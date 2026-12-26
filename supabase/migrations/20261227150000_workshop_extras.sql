-- Hints for teams that are stuck, an extra task for those that are done early, and shooting stars for
-- people who are waiting for the start.

create table public.workshop_extras (
  room text not null references public.workshop_rooms on delete cascade,
  stage int not null,
  team int not null,
  -- -1: `value` is how many hints the team has opened.
  -- Otherwise somebody's number: `value` is 1 if they got the extra task right.
  part int not null,
  value int not null,
  primary key (room, stage, team, part)
);
alter table public.workshop_extras enable row level security;
revoke all on public.workshop_extras from public, anon, authenticated;
alter table public.workshop_players add column waved_at timestamptz;

create or replace function public.workshop_progress(r public.workshop_rooms, s int)
returns table (team int, points int, done numeric)
language sql stable set search_path = '' as $$
  with plan as (
    select r.plan -> s ->> 'kind' as kind, (r.plan -> s ->> 'parts')::int as parts
  ), base as (
    select t.team, t.seal, p.kind, p.parts,
      (select count(*) from public.workshop_marks m
        where m.room = r.code and m.stage = s and m.team = t.team)::int as got,
      (select coalesce(sum(m.value), 0) from public.workshop_marks m
        where m.room = r.code and m.stage = s and m.team = t.team)::int as worth,
      (select max(m.at) from public.workshop_marks m
        where m.room = r.code and m.stage = s and m.team = t.team) as last,
      (select count(*) from public.workshop_here(r) h where h.team = t.team
        and not exists (select 1 from public.workshop_marks m where m.room = r.code
          and m.stage = s and m.team = t.team and m.part = h.number))::int as missing
    from public.workshop_teams t cross join plan p
    where t.room = r.code
  ), shares as (
    select b.*, case
      when b.kind in ('seats', 'talk') then 0
      when public.workshop_alone(b.kind) then coalesce(b.got::numeric / nullif(b.got + b.missing, 0), 0)
      else least(1, b.got::numeric / b.parts) end as share
    from base b
  ), placed as (
    select x.*, row_number() over (partition by x.share >= 1 order by x.last) as place from shares x
  )
  select x.team, greatest(0,
    (case x.kind
      when 'seats' then 0
      when 'talk' then 0
      when 'quiz' then coalesce(round(100.0 * x.worth / nullif(x.parts * (x.got + x.missing), 0)), 0)
      when 'try' then round(100 * x.share)
      when 'together' then round(100 * x.share)
      when 'raid' then 20 * least(3, (select count(*) from public.workshop_breaks b
          where b.room = r.code and b.team = x.team))
        + case when x.seal is not null and not exists (select 1 from public.workshop_breaks b
          where b.room = r.code and b.target = x.team) then 60 else 0 end
      -- the first three teams get a little extra
      else round(100 * x.share) + case when x.share >= 1 then greatest(0, 40 - 10 * x.place) else 0 end
    end)::int
    -- a hint costs 10, and the extra task brings 20 if the whole team gets it right
    - 10 * coalesce((select e.value from public.workshop_extras e
        where e.room = r.code and e.stage = s and e.team = x.team and e.part = -1), 0)
    + coalesce((select round(20.0 * sum(e.value) / greatest(count(*),
          (select count(*) from public.workshop_here(r) h where h.team = x.team)))::int
        from public.workshop_extras e
        where e.room = r.code and e.stage = s and e.team = x.team and e.part >= 0), 0)),
    x.share
  from placed x
$$;

create or replace function public.workshop_me(player uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  me public.workshop_players;
  r public.workshop_rooms;
  t public.workshop_teams;
  kind text;
  answer jsonb;
begin
  select * into me from public.workshop_players p where p.token = player;
  if me.token is null then raise exception 'no_room'; end if;
  r := public.workshop_room(me.room);
  if me.seen_at < now() - interval '20 seconds' then
    update public.workshop_players p set seen_at = now() where p.token = player;
  end if;
  answer := public.workshop_view(r) || jsonb_build_object('number', me.number, 'team', me.team,
    'names', public.workshop_names(r, me.number, me.team));
  if me.team is null then return answer; end if;

  select * into t from public.workshop_teams w where w.room = r.code and w.team = me.team;
  kind := r.plan -> r.stage ->> 'kind';
  return answer || jsonb_build_object(
    'mates', (select coalesce(jsonb_agg(h.number order by h.rank), '[]') from public.workshop_here(r) h
      where h.team = me.team),
    'points', (select p.points from public.workshop_totals(r) p where p.team = me.team),
    'done', (select coalesce(jsonb_object_agg(m.part, m.value), '{}') from public.workshop_marks m
      where m.room = r.code and m.stage = r.stage and m.team = me.team),
    'help', t.help_at is not null,
    'hints', coalesce((select e.value from public.workshop_extras e
      where e.room = r.code and e.stage = r.stage and e.team = me.team and e.part = -1), 0),
    'extra', (select e.value from public.workshop_extras e
      where e.room = r.code and e.stage = r.stage and e.team = me.team and e.part = me.number),
    'sealed', t.way,
    'open', exists (select 1 from public.workshop_breaks b where b.room = r.code and b.target = me.team),
    'ticket', t.ticket
  ) || case
    when r.ended_at is not null then '{}'
    when kind = 'crack' then jsonb_build_object('hash', r.books -> 'plain' ->> t.secret)
    when kind = 'raid' then jsonb_build_object('targets', (
      select coalesce(jsonb_agg(jsonb_build_object('team', o.team, 'way', o.way, 'seal', o.seal,
          'open', exists (select 1 from public.workshop_breaks b
            where b.room = r.code and b.team = me.team and b.target = o.team)) order by o.team), '[]')
      from public.workshop_teams o where o.room = r.code and o.team <> me.team and o.seal is not null))
    when kind = 'together' then jsonb_build_object('lit', (
      select count(*) from public.workshop_marks m where m.room = r.code and m.stage = r.stage))
    else '{}' end;
end $$;

create or replace function public.workshop_screen(room_code text) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare r public.workshop_rooms := public.workshop_room(room_code);
begin
  return public.workshop_view(r) || jsonb_build_object(
    'teams', (select coalesce(jsonb_agg(jsonb_build_object('team', t.team,
        'done', round(100 * p.done), 'sealed', t.seal is not null,
        'open', exists (select 1 from public.workshop_breaks b where b.room = r.code and b.target = t.team))
        order by t.team), '[]')
      from public.workshop_teams t join public.workshop_totals(r) p on p.team = t.team
      where t.room = r.code),
    'arrived', case when r.stage = -1 then (select coalesce(jsonb_agg(p.number order by p.seen_at desc), '[]')
      from public.workshop_players p where p.room = r.code
        and (p.bot or p.seen_at > now() - interval '3 minutes')) end,
    'names', case when r.stage = -1 then public.workshop_names(r) end,
    'waves', case when r.stage = -1 then (select coalesce(jsonb_agg(jsonb_build_object('number', p.number,
        'at', floor(1000 * extract(epoch from p.waved_at))::bigint) order by p.waved_at), '[]')
      from public.workshop_players p where p.room = r.code and p.waved_at > now() - interval '10 seconds') end,
    'lit', (select count(*) from public.workshop_marks m where m.room = r.code and m.stage = r.stage),
    'right', (select sum(m.value) from public.workshop_marks m where m.room = r.code and m.stage = r.stage));
end $$;

-- `hint` counts from 1. Two people who tap at the same time open the same one.
create function public.workshop_hint(player uuid, at_stage int, hint int) returns void
language plpgsql security definer set search_path = '' as $$
declare me public.workshop_players := public.workshop_turn(player, at_stage,
  array['try', 'quiz', 'pieces', 'crack', 'write', 'seal', 'raid']);
begin
  if hint is null or hint not between 1 and 3 then raise exception 'bad_part'; end if;
  insert into public.workshop_extras as e (room, stage, team, part, value)
  values (me.room, at_stage, me.team, -1, 1)
  on conflict on constraint workshop_extras_pkey do update set value = greatest(e.value, least(hint, e.value + 1));
end $$;

-- One try each, and only after the real task is done.
create function public.workshop_extra(player uuid, at_stage int, good boolean) returns void
language plpgsql security definer set search_path = '' as $$
declare
  me public.workshop_players := public.workshop_turn(player, at_stage,
    array['try', 'quiz', 'pieces', 'crack', 'write', 'seal']);
  s jsonb;
begin
  select w.plan -> w.stage into s from public.workshop_rooms w where w.code = me.room;
  if (select count(*) from public.workshop_marks m where m.room = me.room and m.stage = at_stage
      and m.team = me.team and (m.part = me.number or not public.workshop_alone(s ->> 'kind')))
    < (case when public.workshop_alone(s ->> 'kind') then 1 else (s ->> 'parts')::int end)
  then raise exception 'too_early'; end if;
  insert into public.workshop_extras (room, stage, team, part, value)
  values (me.room, at_stage, me.team, me.number, case when good then 1 else 0 end)
  on conflict do nothing;
end $$;

-- A shooting star with this person's name, on the big screen.
create function public.workshop_wave(player uuid) returns void
language sql security definer set search_path = '' as $$
  update public.workshop_players p set waved_at = now(), seen_at = now()
  where p.token = player and (p.waved_at is null or p.waved_at < now() - interval '4 seconds')
$$;

revoke execute on function public.workshop_hint(uuid, int, int), public.workshop_extra(uuid, int, boolean),
  public.workshop_wave(uuid) from public;
grant execute on function public.workshop_hint(uuid, int, int), public.workshop_extra(uuid, int, boolean),
  public.workshop_wave(uuid) to anon, authenticated;
