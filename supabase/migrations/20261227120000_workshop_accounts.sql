-- People join a workshop with their account and under the name they chose for the league.
-- Only the made-up people of a rehearsal still get a made-up name, which the site picks by number.

alter table public.workshop_players add column learner uuid references public.learners on delete cascade;
create unique index workshop_players_learner on public.workshop_players (learner, room);

-- By number. For one person: their own name and those of their team.
create function public.workshop_names(r public.workshop_rooms, me int default null, my_team int default null)
returns jsonb
language sql stable set search_path = '' as $$
  select coalesce(jsonb_object_agg(p.number, l.name), '{}')
  from public.workshop_players p join public.learners l on l.id = p.learner
  where p.room = r.code and (me is null or p.number = me or p.team = my_team)
$$;
revoke execute on function public.workshop_names(public.workshop_rooms, int, int)
  from public, anon, authenticated;

create or replace function public.workshop_join(room_code text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  r public.workshop_rooms;
  me public.workshop_players;
  size int;
  who uuid := auth.uid();
begin
  if who is null then raise exception 'signed_out'; end if;
  -- one at a time, so that two people don't get the same number
  perform 1 from public.workshop_rooms w where w.code = upper(trim(room_code)) for update;
  r := public.workshop_room(room_code);
  -- one seat per account, so another phone or a second scan leads back to it
  update public.workshop_players p set seen_at = now()
    where p.room = r.code and p.learner = who returning * into me;
  if me.token is not null then return jsonb_build_object('code', r.code, 'token', me.token); end if;
  if r.ended_at is not null then raise exception 'over'; end if;
  if not exists (select 1 from public.learners l where l.id = who and l.name is not null) then
    raise exception 'no_name';
  end if;
  select count(*) into size from public.workshop_players p where p.room = r.code;
  if size >= 120 then raise exception 'full'; end if;
  insert into public.workshop_players (room, number, learner, team)
  values (r.code,
    (select coalesce(max(p.number), -1) + 1 from public.workshop_players p where p.room = r.code),
    who,
    -- late, so straight into the smallest team
    case when r.stage >= 0 then (select t.team from public.workshop_teams t where t.room = r.code
      order by (select count(*) from public.workshop_here(r) h where h.team = t.team), t.team limit 1) end)
  returning * into me;
  return jsonb_build_object('code', r.code, 'token', me.token);
end $$;
revoke execute on function public.workshop_join(text) from anon;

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
    'lit', (select count(*) from public.workshop_marks m where m.room = r.code and m.stage = r.stage),
    'right', (select sum(m.value) from public.workshop_marks m where m.room = r.code and m.stage = r.stage));
end $$;

create or replace function public.workshop_panel(room_code text) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare r public.workshop_rooms := public.workshop_room(room_code);
begin
  if r.host is distinct from auth.uid() then raise exception 'not_yours'; end if;
  return public.workshop_view(r) || jsonb_build_object(
    'report', r.report,
    'teams', (select coalesce(jsonb_agg(jsonb_build_object('team', t.team, 'points', p.points,
        'done', round(100 * p.done), 'help', t.help_at is not null) order by t.team), '[]')
      from public.workshop_teams t join public.workshop_totals(r) p on p.team = t.team
      where t.room = r.code),
    'names', public.workshop_names(r),
    'people', (select coalesce(jsonb_agg(jsonb_build_object('number', p.number, 'team', p.team, 'bot', p.bot,
        'here', p.bot or p.seen_at > now() - interval '3 minutes') order by p.number), '[]')
      from public.workshop_players p where p.room = r.code));
end $$;
