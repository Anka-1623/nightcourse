-- A second code to crack, which turns the stage into a race, and vaults of the site's own in the raid, so
-- that there's something to open when every team sealed well.

alter table public.workshop_teams add column second int not null default floor(random() * 256)::int;

-- They are numbered from -1 down. A raid has one fewer than its `parts`, so older rooms have none.
-- One in four can't be opened: no code gives a random hash, just like a seal with a secret salt.
create function public.workshop_vaults(r public.workshop_rooms)
returns table (team int, way text, seal text)
language sql stable set search_path = '' as $$
  select -v.n, v.way, case v.way when 'secret' then encode(v.dice, 'hex')
    else r.books -> v.way ->> get_byte(v.dice, 0) end
  from (
    select n, d.dice, (array['plain', 'secret', 'fixed', 'plain'])[1 + (n + ascii(r.code)) % 4] as way
    from generate_series(1, (r.plan -> r.stage ->> 'parts')::int - 1) n
    cross join lateral (select sha256(convert_to(
      r.code || n || extract(epoch from r.created_at)::text, 'UTF8')) as dice) d
    where r.plan -> r.stage ->> 'kind' = 'raid'
  ) v
$$;
revoke execute on function public.workshop_vaults(public.workshop_rooms) from public, anon, authenticated;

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
      -- a vault of the site is worth half as much as another team's seal
      when 'raid' then least(60, (select coalesce(sum(case when b.target < 0 then 10 else 20 end), 0)
          from public.workshop_breaks b where b.room = r.code and b.team = x.team))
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
    when kind = 'crack' then jsonb_build_object(
      'rounds', (r.plan -> r.stage ->> 'parts')::int,
      'hash', r.books -> 'plain' ->> case when exists (select 1 from public.workshop_marks m
        where m.room = r.code and m.stage = r.stage and m.team = me.team and m.part = 0)
        then t.second else t.secret end)
    when kind = 'raid' then jsonb_build_object('targets', (
      select coalesce(jsonb_agg(jsonb_build_object('team', o.team, 'way', o.way, 'seal', o.seal,
          'open', exists (select 1 from public.workshop_breaks b
            where b.room = r.code and b.team = me.team and b.target = o.team)) order by o.team < 0 desc, abs(o.team)), '[]')
      from (select w.team, w.way, w.seal from public.workshop_teams w
          where w.room = r.code and w.team <> me.team and w.seal is not null
        union all select v.team, v.way, v.seal from public.workshop_vaults(r) v) o))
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
    'vaults', (select coalesce(jsonb_agg(jsonb_build_object('team', v.team, 'by', (
        select b.team from public.workshop_breaks b where b.room = r.code and b.target = v.team
        order by b.at limit 1)) order by v.team desc), '[]') from public.workshop_vaults(r) v),
    'lit', (select count(*) from public.workshop_marks m where m.room = r.code and m.stage = r.stage),
    'right', (select sum(m.value) from public.workshop_marks m where m.room = r.code and m.stage = r.stage));
end $$;

create or replace function public.workshop_mark(player uuid, at_stage int, part int default 0, value int default 0)
returns void
language plpgsql security definer set search_path = '' as $$
declare
  me public.workshop_players := public.workshop_turn(player, at_stage,
    array['try', 'quiz', 'pieces', 'crack', 'write', 'raid', 'together']);
  s jsonb;
begin
  select w.plan -> w.stage into s from public.workshop_rooms w where w.code = me.room;
  if public.workshop_alone(s ->> 'kind') then part := me.number;
  elsif part is null or part not between 0 and (s ->> 'parts')::int - 1 then raise exception 'bad_part';
  end if;
  if s ->> 'kind' = 'crack' and not exists (select 1 from public.workshop_teams t
    where t.room = me.room and t.team = me.team
      and value = case part when 0 then t.secret when 1 then t.second end) then raise exception 'wrong'; end if;
  insert into public.workshop_marks (room, stage, team, part, value)
  values (me.room, at_stage, me.team, part,
    case when s ->> 'kind' = 'crack' then value
      else least(greatest(coalesce(value, 0), 0), (s ->> 'parts')::int) end)
  on conflict do nothing;
end $$;

create or replace function public.workshop_break(player uuid, at_stage int, target int, guess int) returns void
language plpgsql security definer set search_path = '' as $$
declare me public.workshop_players := public.workshop_turn(player, at_stage, array['raid']);
begin
  if not exists (select 1 from public.workshop_rooms r cross join lateral (
      select t.team, t.way, t.seal from public.workshop_teams t where t.room = r.code and t.team <> me.team
      union all select v.team, v.way, v.seal from public.workshop_vaults(r) v) o
    where r.code = me.room and o.team = target and o.way <> 'secret'
      and guess between 0 and 255 and r.books -> o.way ->> guess = o.seal) then raise exception 'wrong'; end if;
  insert into public.workshop_breaks (room, team, target) values (me.room, me.team, target)
  on conflict do nothing;
end $$;

create or replace function public.workshop_bots(r public.workshop_rooms) returns void
language plpgsql set search_path = '' as $$
declare
  kind text := r.plan -> r.stage ->> 'kind';
  parts int := (r.plan -> r.stage ->> 'parts')::int;
  t record;
begin
  if r.stage < 0 or r.held_at is not null or r.ended_at is not null or kind in ('seats', 'talk') then
    return;
  end if;
  if public.workshop_alone(kind) then
    if kind = 'raid' then
      insert into public.workshop_breaks (room, team, target)
      select r.code, x.team, x.target from (
        select h.team, o.team as target from public.workshop_here(r) h
        join (select w.team, w.way from public.workshop_teams w where w.room = r.code
          union all select v.team, v.way from public.workshop_vaults(r) v) o
          on o.team <> h.team and o.way in ('plain', 'fixed')
        where h.bot order by random() limit 1) x
      on conflict do nothing;
    end if;
    insert into public.workshop_marks (room, stage, team, part, value)
    select r.code, r.stage, h.team, h.number, floor(random() * (parts + 1))::int
    from public.workshop_here(r) h where h.bot and not exists (select 1 from public.workshop_marks m
      where m.room = r.code and m.stage = r.stage and m.part = h.number)
    order by random() limit 3
    on conflict do nothing;
    return;
  end if;
  for t in
    select w.team, w.secret, w.second, (select count(*) from public.workshop_marks m
      where m.room = r.code and m.stage = r.stage and m.team = w.team)::int as got
    from public.workshop_teams w
    where w.room = r.code and exists (select 1 from public.workshop_here(r) h where h.team = w.team and h.bot)
    order by random() limit 1
  loop
    continue when t.got >= parts;
    if kind = 'seal' then
      update public.workshop_teams w set
        way = (array['plain', 'fixed', 'secret', 'secret'])[1 + floor(random() * 4)::int]
        where w.room = r.code and w.team = t.team;
      update public.workshop_teams w set seal = case w.way
          when 'secret' then encode(sha256(gen_random_uuid()::text::bytea), 'hex')
          else r.books -> w.way ->> floor(random() * 256)::int end
        where w.room = r.code and w.team = t.team;
    end if;
    insert into public.workshop_marks (room, stage, team, part, value)
    values (r.code, r.stage, t.team, t.got, case when kind <> 'crack' then 0
      when t.got = 0 then t.secret else t.second end)
    on conflict do nothing;
  end loop;
end $$;
