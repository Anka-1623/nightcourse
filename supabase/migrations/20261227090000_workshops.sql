-- Workshop mode: many people in one room, playing in teams. The words live in `src/content/workshops`.
-- The database only knows what kind each stage is, who is in which team, and who is done.
-- Nobody signs in to take part, and nothing they type is stored. A room is deleted after a day.

create table public.workshop_rooms (
  code text primary key,
  host uuid not null references auth.users on delete cascade,
  theme text not null check (theme ~ '^[a-z0-9-]{1,40}$'),
  -- [{ "kind": "crack", "parts": 1, "minutes": 10 }, ...]
  plan jsonb not null,
  -- The hashes of all 256 codes, made by the real contracts in the host's browser: `plain` without a
  -- salt, `fixed` with a salt that everyone knows. The database can't run a contract itself.
  books jsonb not null,
  team_size int not null check (team_size between 2 and 6),
  -- A try-out with made-up people.
  rehearsal boolean not null,
  -- -1 while people arrive.
  stage int not null default -1,
  ends_at timestamptz,
  held_at timestamptz,
  started_at timestamptz,
  ended_at timestamptz,
  report uuid,
  created_at timestamptz not null default now()
);
create table public.workshop_teams (
  room text not null references public.workshop_rooms on delete cascade,
  team int not null,
  -- The code this team has to find.
  secret int not null default floor(random() * 256)::int,
  -- The team's own code, sealed on a phone. The code itself is never sent.
  seal text,
  way text check (way in ('plain', 'fixed', 'secret')),
  thanks int not null default 0,
  help_at timestamptz,
  ticket uuid,
  primary key (room, team)
);
create table public.workshop_players (
  token uuid primary key default gen_random_uuid(),
  room text not null references public.workshop_rooms on delete cascade,
  -- The site turns it into a name, such as Purple Owl.
  number int not null,
  team int,
  bot boolean not null default false,
  seen_at timestamptz not null default now(),
  unique (room, number)
);
-- What's done. In stages that everyone does alone, `part` is the person's number.
create table public.workshop_marks (
  room text not null references public.workshop_rooms on delete cascade,
  stage int not null,
  team int not null,
  part int not null,
  value int not null default 0,
  at timestamptz not null default clock_timestamp(),
  primary key (room, stage, team, part)
);
create table public.workshop_breaks (
  room text not null references public.workshop_rooms on delete cascade,
  team int not null,
  target int not null,
  at timestamptz not null default clock_timestamp(),
  primary key (room, team, target)
);
-- Points of the stages that are over.
create table public.workshop_scores (
  room text not null references public.workshop_rooms on delete cascade,
  stage int not null,
  team int not null,
  points int not null,
  -- 0 to 1
  done numeric not null,
  primary key (room, stage, team)
);
-- What the host keeps: totals, and nobody's name.
create table public.workshop_reports (
  id uuid primary key default gen_random_uuid(),
  host uuid not null references auth.users on delete cascade,
  held_on date not null default (now() at time zone 'utc')::date,
  theme text not null,
  people int not null,
  teams int not null,
  minutes int not null,
  -- [{ "kind": "crack", "done": 87 }, ...]
  stages jsonb not null,
  -- Lessons that the teams finished in the week after.
  lessons int not null default 0
);
-- The week after: a team's shared goal. Phones only hold the ticket.
create table public.workshop_weeks (
  ticket uuid primary key default gen_random_uuid(),
  report uuid not null references public.workshop_reports on delete cascade,
  lessons int not null default 0,
  goal int not null,
  until date not null
);
create index on public.workshop_rooms (host);
create index on public.workshop_players (room);
create index on public.workshop_reports (host);
create index on public.workshop_weeks (report);

do $$
declare t text;
begin
  foreach t in array array['rooms', 'teams', 'players', 'marks', 'breaks', 'scores', 'reports', 'weeks'] loop
    execute format('alter table public.workshop_%s enable row level security', t);
    execute format('revoke all on public.workshop_%s from public, anon, authenticated', t);
  end loop;
end $$;

-- ---------- inside ----------

create function public.workshop_alone(kind text) returns boolean
language sql immutable set search_path = '' as $$
  select kind in ('try', 'quiz', 'raid', 'together')
$$;

-- People whose phone was heard from lately. Made-up ones are always there, but as soon as a team has
-- real people, only those count: they're the ones who have to get something done.
create function public.workshop_here(r public.workshop_rooms)
returns table (number int, team int, bot boolean, rank int, size int)
language sql stable set search_path = '' as $$
  select h.number, h.team, h.bot,
    (row_number() over (partition by h.team order by h.number) - 1)::int,
    (count(*) over (partition by h.team))::int
  from public.workshop_players h
  where h.room = r.code and (h.bot or h.seen_at > now() - interval '3 minutes')
    and not (h.bot and h.team is not null and exists (
      select 1 from public.workshop_players o
      where o.room = r.code and o.team = h.team and not o.bot
        and o.seen_at > now() - interval '3 minutes'))
$$;

-- How every team is doing in one stage.
create function public.workshop_progress(r public.workshop_rooms, s int)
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
  select x.team,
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
    end)::int,
    x.share
  from placed x
$$;

-- Everything so far: finished stages, the running one, and thanks from other tables.
create function public.workshop_totals(r public.workshop_rooms)
returns table (team int, points int, done numeric)
language sql stable set search_path = '' as $$
  select t.team, (t.thanks * 10 + coalesce(p.points, 0) + coalesce((
      select sum(s.points) from public.workshop_scores s
      where s.room = r.code and s.team = t.team), 0))::int, coalesce(p.done, 0)
  from public.workshop_teams t
  left join public.workshop_progress(r, r.stage) p on p.team = t.team and r.ended_at is null
  where t.room = r.code
$$;

-- What anybody with the code may see. Only the three best teams are named with their points.
create function public.workshop_view(r public.workshop_rooms) returns jsonb
language sql stable set search_path = '' as $$
  select jsonb_build_object(
    'code', r.code, 'theme', r.theme, 'stage', r.stage, 'rehearsal', r.rehearsal,
    'held', r.held_at is not null, 'ended', r.ended_at is not null,
    'left', ceil(extract(epoch from r.ends_at - coalesce(r.held_at, now())))::int,
    'here', (select count(*) from public.workshop_players p where p.room = r.code
      and (p.bot or p.seen_at > now() - interval '3 minutes')),
    'top', (select coalesce(jsonb_agg(jsonb_build_object('team', x.team, 'points', x.points)
        order by x.points desc, x.team), '[]')
      from (select * from public.workshop_totals(r) t where t.points > 0
        order by t.points desc, t.team limit 3) x))
$$;

create function public.workshop_room(room_code text) returns public.workshop_rooms
language plpgsql stable set search_path = '' as $$
declare r public.workshop_rooms;
begin
  select * into r from public.workshop_rooms w where w.code = upper(trim(room_code))
    and w.created_at > now() - interval '1 day';
  if r.code is null then raise exception 'no_room'; end if;
  return r;
end $$;

create function public.workshop_sweep() returns void
language sql set search_path = '' as $$
  delete from public.workshop_rooms where created_at < now() - interval '1 day';
  delete from public.workshop_weeks where until < (now() at time zone 'utc')::date - 1;
$$;

create function public.workshop_freeze(r public.workshop_rooms) returns void
language sql set search_path = '' as $$
  insert into public.workshop_scores (room, stage, team, points, done)
  select r.code, r.stage, p.team, p.points, p.done from public.workshop_progress(r, r.stage) p
  on conflict on constraint workshop_scores_pkey do update
    set points = excluded.points, done = excluded.done
$$;

create function public.workshop_finish(r public.workshop_rooms) returns void
language plpgsql set search_path = '' as $$
declare
  people int;
  report_id uuid;
  today date := (now() at time zone 'utc')::date;
begin
  perform public.workshop_freeze(r);
  select count(*) into people from public.workshop_players p
    where p.room = r.code and not p.bot and p.team is not null;
  if people > 0 and not r.rehearsal then
    insert into public.workshop_reports (host, theme, people, teams, minutes, stages)
    values (r.host, r.theme, people,
      (select count(distinct p.team) from public.workshop_players p where p.room = r.code),
      ceil(extract(epoch from now() - r.started_at) / 60)::int,
      -- a stage that was never reached says null
      (select jsonb_agg(jsonb_build_object('kind', s.value ->> 'kind', 'done',
          (select round(100 * avg(c.done)) from public.workshop_scores c
            where c.room = r.code and c.stage = s.ordinality - 1)) order by s.ordinality)
        from jsonb_array_elements(r.plan) with ordinality s))
    returning id into report_id;
    update public.workshop_teams t set ticket = gen_random_uuid()
      where t.room = r.code and exists (select 1 from public.workshop_players p
        where p.room = r.code and p.team = t.team);
    insert into public.workshop_weeks (ticket, report, goal, until)
    select t.ticket, report_id, 3 * (select count(*) from public.workshop_players p
      where p.room = r.code and p.team = t.team), today + 7
    from public.workshop_teams t where t.room = r.code and t.ticket is not null;
    -- the public totals leave out the small ones, which are mostly tests
    if people >= 5 then
      insert into public.counts as c (day, what, n) values (today, 'workshop', 1), (today, 'workshop:people', people)
      on conflict on constraint counts_pkey do update set n = c.n + excluded.n;
    end if;
  end if;
  update public.workshop_rooms w set ended_at = now(), held_at = null, ends_at = null, report = report_id
    where w.code = r.code;
end $$;

-- Made-up people get on with it, a few at a time.
create function public.workshop_bots(r public.workshop_rooms) returns void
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
        join public.workshop_teams o on o.room = r.code and o.team <> h.team and o.way in ('plain', 'fixed')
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
    select w.team, w.secret, (select count(*) from public.workshop_marks m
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
    values (r.code, r.stage, t.team, t.got, case when kind = 'crack' then t.secret else 0 end)
    on conflict do nothing;
  end loop;
end $$;

-- ---------- the host ----------

create function public.workshop_open(theme text, plan jsonb, books jsonb, team_size int, rehearsal boolean)
returns text
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
  new_code text;
  letters constant text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
begin
  if me is null then raise exception 'signed_out'; end if;
  perform public.workshop_sweep();
  if jsonb_typeof(plan) is distinct from 'array' or jsonb_array_length(plan) not between 1 and 24
    or exists (select 1 from jsonb_array_elements(plan) s
      where (s ->> 'kind') is null or s ->> 'kind' not in
          ('seats', 'talk', 'try', 'quiz', 'pieces', 'crack', 'write', 'seal', 'raid', 'together')
        or coalesce(s ->> 'parts', '') !~ '^[1-9]$' or coalesce(s ->> 'minutes', '') !~ '^[1-9]\d?$')
  then raise exception 'bad_plan'; end if;
  if (select count(*) from jsonb_each(books)) <> 2 or exists (
    select 1 from unnest(array['plain', 'fixed']) w
    where jsonb_typeof(books -> w) is distinct from 'array' or jsonb_array_length(books -> w) <> 256
      or exists (select 1 from jsonb_array_elements_text(books -> w) h where h !~ '^[0-9a-f]{64}$'))
  then raise exception 'bad_books'; end if;
  if (select count(*) from public.workshop_rooms r where r.host = me and r.ended_at is null) >= 3 then
    raise exception 'too_many_rooms';
  end if;
  loop
    select string_agg(substr(letters, 1 + floor(random() * 31)::int, 1), '') into new_code
      from generate_series(1, 5);
    begin
      insert into public.workshop_rooms (code, host, theme, plan, books, team_size, rehearsal)
      values (new_code, me, workshop_open.theme,
        -- only what we know, whatever else was sent along
        (select jsonb_agg(jsonb_build_object('kind', s.value ->> 'kind',
          'parts', (s.value ->> 'parts')::int, 'minutes', (s.value ->> 'minutes')::int) order by s.ordinality)
          from jsonb_array_elements(plan) with ordinality s),
        books, workshop_open.team_size, workshop_open.rehearsal);
      exit;
    exception when unique_violation then null; -- taken, try another one
    end;
  end loop;
  if rehearsal then
    insert into public.workshop_players (room, number, bot)
    select new_code, n, true from generate_series(0, 18) n;
  end if;
  return new_code;
end $$;

create function public.workshop_mine() returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'rooms', (select coalesce(jsonb_agg(jsonb_build_object('code', r.code, 'theme', r.theme,
        'stage', r.stage, 'rehearsal', r.rehearsal) order by r.created_at desc), '[]')
      from public.workshop_rooms r where r.host = auth.uid() and r.ended_at is null
        and r.created_at > now() - interval '1 day'),
    'reports', (select coalesce(jsonb_agg(to_jsonb(p) - 'host' order by p.held_on desc, p.id), '[]')
      from public.workshop_reports p where p.host = auth.uid()))
$$;

create function public.workshop_forget(report uuid) returns void
language sql security definer set search_path = '' as $$
  delete from public.workshop_reports p where p.id = report and p.host = auth.uid()
$$;

create function public.workshop_control(room_code text, action text, value int default null, other int default null)
returns void
language plpgsql security definer set search_path = '' as $$
declare
  r public.workshop_rooms;
  n int;
begin
  -- one action at a time, or a double tap would skip a stage
  perform 1 from public.workshop_rooms w where w.code = upper(trim(room_code)) for update;
  r := public.workshop_room(room_code);
  if r.host is distinct from auth.uid() then raise exception 'not_yours'; end if;
  if r.ended_at is not null then raise exception 'over'; end if;
  case action
    when 'next' then
      -- `value` is the stage the host was looking at
      if value is distinct from r.stage then return; end if;
      if r.stage = -1 then
        select count(*) into n from public.workshop_players p
          where p.room = r.code and (p.bot or p.seen_at > now() - interval '3 minutes');
        if n = 0 then raise exception 'nobody'; end if;
        n := greatest(1, round(n::numeric / r.team_size)::int);
        insert into public.workshop_teams (room, team) select r.code, x from generate_series(1, n) x;
        update public.workshop_players p set team = s.team from (
          select q.token, 1 + (row_number() over (order by q.bot, random()) - 1) % n as team
          from public.workshop_players q where q.room = r.code
            and (q.bot or q.seen_at > now() - interval '3 minutes')) s
          where p.token = s.token;
      else
        perform public.workshop_freeze(r);
      end if;
      if r.stage + 1 >= jsonb_array_length(r.plan) then
        perform public.workshop_finish(r);
      else
        update public.workshop_rooms w set stage = r.stage + 1, held_at = null,
          started_at = coalesce(w.started_at, now()),
          ends_at = now() + make_interval(mins => (r.plan -> (r.stage + 1) ->> 'minutes')::int)
          where w.code = r.code;
      end if;
      update public.workshop_teams t set help_at = null where t.room = r.code;
    when 'back' then
      if r.stage < 1 or value is distinct from r.stage then return; end if;
      delete from public.workshop_scores s where s.room = r.code and s.stage >= r.stage - 1;
      update public.workshop_rooms w set stage = r.stage - 1, held_at = null,
        ends_at = now() + make_interval(mins => (r.plan -> (r.stage - 1) ->> 'minutes')::int)
        where w.code = r.code;
    when 'hold' then
      update public.workshop_rooms w set held_at = now()
        where w.code = r.code and w.held_at is null and w.stage >= 0;
    when 'go' then
      update public.workshop_rooms w set ends_at = w.ends_at + (now() - w.held_at), held_at = null
        where w.code = r.code and w.held_at is not null;
    when 'more' then
      update public.workshop_rooms w
        set ends_at = greatest(w.ends_at, coalesce(w.held_at, now())) + make_interval(mins => 2)
        where w.code = r.code and w.stage >= 0;
    when 'thank' then
      update public.workshop_teams t set thanks = least(t.thanks + 1, 20)
        where t.room = r.code and t.team = value;
    when 'helped' then
      update public.workshop_teams t set help_at = null where t.room = r.code and t.team = value;
    when 'move' then
      update public.workshop_players p set team = other where p.room = r.code and p.number = value
        and exists (select 1 from public.workshop_teams t where t.room = r.code and t.team = other);
    when 'drop' then
      delete from public.workshop_players p where p.room = r.code and p.number = value;
    when 'bots' then
      if r.rehearsal then perform public.workshop_bots(r); end if;
    when 'end' then
      if r.stage = -1 then delete from public.workshop_rooms w where w.code = r.code;
      else perform public.workshop_finish(r); end if;
    else raise exception 'bad_action';
  end case;
end $$;

-- The big screen. Anybody with the code can open it, so there's nothing on it that isn't for the room.
create function public.workshop_screen(room_code text) returns jsonb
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
    'lit', (select count(*) from public.workshop_marks m where m.room = r.code and m.stage = r.stage),
    'right', (select sum(m.value) from public.workshop_marks m where m.room = r.code and m.stage = r.stage));
end $$;

create function public.workshop_panel(room_code text) returns jsonb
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
    'people', (select coalesce(jsonb_agg(jsonb_build_object('number', p.number, 'team', p.team, 'bot', p.bot,
        'here', p.bot or p.seen_at > now() - interval '3 minutes') order by p.number), '[]')
      from public.workshop_players p where p.room = r.code));
end $$;

-- ---------- taking part ----------

create function public.workshop_join(room_code text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  r public.workshop_rooms;
  me public.workshop_players;
  size int;
begin
  -- one at a time, so that two people don't get the same number
  perform 1 from public.workshop_rooms w where w.code = upper(trim(room_code)) for update;
  r := public.workshop_room(room_code);
  if r.ended_at is not null then raise exception 'over'; end if;
  select count(*) into size from public.workshop_players p where p.room = r.code;
  if size >= 120 then raise exception 'full'; end if;
  insert into public.workshop_players (room, number, team)
  values (r.code,
    (select coalesce(max(p.number), -1) + 1 from public.workshop_players p where p.room = r.code),
    -- late, so straight into the smallest team
    case when r.stage >= 0 then (select t.team from public.workshop_teams t where t.room = r.code
      order by (select count(*) from public.workshop_here(r) h where h.team = t.team), t.team limit 1) end)
  returning * into me;
  return jsonb_build_object('code', r.code, 'token', me.token);
end $$;

create function public.workshop_me(player uuid) returns jsonb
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
  answer := public.workshop_view(r) || jsonb_build_object('number', me.number, 'team', me.team);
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

-- Finds the player for something that changes the game, or says why it can't.
create function public.workshop_turn(player uuid, at_stage int, kinds text[]) returns public.workshop_players
language plpgsql stable set search_path = '' as $$
declare
  me public.workshop_players;
  r public.workshop_rooms;
begin
  select * into me from public.workshop_players p where p.token = player;
  if me.token is null then raise exception 'no_room'; end if;
  r := public.workshop_room(me.room);
  if me.team is null or r.ended_at is not null or r.stage is distinct from at_stage
    or not (r.plan -> r.stage ->> 'kind' = any (kinds)) then raise exception 'too_late'; end if;
  return me;
end $$;

create function public.workshop_mark(player uuid, at_stage int, part int default 0, value int default 0)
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
    where t.room = me.room and t.team = me.team and t.secret = value) then raise exception 'wrong'; end if;
  insert into public.workshop_marks (room, stage, team, part, value)
  values (me.room, at_stage, me.team, part,
    case when s ->> 'kind' = 'crack' then value
      else least(greatest(coalesce(value, 0), 0), (s ->> 'parts')::int) end)
  on conflict do nothing;
end $$;

-- Only the seal arrives here. How it was made is no secret, because everyone can read a contract.
create function public.workshop_seal(player uuid, at_stage int, way text, seal text) returns void
language plpgsql security definer set search_path = '' as $$
declare me public.workshop_players := public.workshop_turn(player, at_stage, array['seal']);
begin
  if seal is null or seal !~ '^[0-9a-f]{64}$' or way is null then raise exception 'bad_seal'; end if;
  update public.workshop_teams t set seal = workshop_seal.seal, way = workshop_seal.way
    where t.room = me.room and t.team = me.team and t.seal is null;
  insert into public.workshop_marks (room, stage, team, part) values (me.room, at_stage, me.team, 0)
  on conflict do nothing;
end $$;

create function public.workshop_break(player uuid, at_stage int, target int, guess int) returns void
language plpgsql security definer set search_path = '' as $$
declare me public.workshop_players := public.workshop_turn(player, at_stage, array['raid']);
begin
  if not exists (select 1 from public.workshop_teams t join public.workshop_rooms r on r.code = t.room
    where t.room = me.room and t.team = target and t.team <> me.team and t.way <> 'secret'
      and guess between 0 and 255 and r.books -> t.way ->> guess = t.seal) then raise exception 'wrong'; end if;
  insert into public.workshop_breaks (room, team, target) values (me.room, me.team, target)
  on conflict do nothing;
end $$;

create function public.workshop_help(player uuid, needed boolean) returns void
language sql security definer set search_path = '' as $$
  update public.workshop_teams t set help_at = case when needed then now() end
  from public.workshop_players p
  where p.token = player and t.room = p.room and t.team = p.team
$$;

-- ---------- the week after ----------

create function public.workshop_week(ticket uuid, finished boolean default false) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare w public.workshop_weeks;
begin
  if finished then
    update public.workshop_weeks x set lessons = x.lessons + 1
      where x.ticket = workshop_week.ticket and x.lessons < 999
        and x.until >= (now() at time zone 'utc')::date
      returning * into w;
    if w.ticket is not null then
      update public.workshop_reports p set lessons = p.lessons + 1 where p.id = w.report;
    end if;
  end if;
  select * into w from public.workshop_weeks x where x.ticket = workshop_week.ticket;
  if w.ticket is null then return null; end if;
  return jsonb_build_object('lessons', w.lessons, 'goal', w.goal, 'until', w.until);
end $$;

-- The numbers page also says how many workshops there were.
create function public.workshop_numbers() returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'workshops', coalesce(sum(n) filter (where what = 'workshop'), 0),
    'people', coalesce(sum(n) filter (where what = 'workshop:people'), 0))
  from public.counts where what in ('workshop', 'workshop:people')
$$;

-- ---------- who may call what ----------

do $$
declare f record;
begin
  for f in select p.oid::regprocedure as name from pg_proc p
    where p.pronamespace = 'public'::regnamespace and p.proname like 'workshop\_%' loop
    execute format('revoke execute on function %s from public, anon, authenticated', f.name);
  end loop;
end $$;
grant execute on function public.workshop_open(text, jsonb, jsonb, int, boolean), public.workshop_mine(),
  public.workshop_forget(uuid), public.workshop_control(text, text, int, int), public.workshop_panel(text)
  to authenticated;
grant execute on function public.workshop_screen(text), public.workshop_join(text), public.workshop_me(uuid),
  public.workshop_mark(uuid, int, int, int), public.workshop_seal(uuid, int, text, text),
  public.workshop_break(uuid, int, int, int), public.workshop_help(uuid, boolean),
  public.workshop_week(uuid, boolean), public.workshop_numbers() to anon, authenticated;

do $$ begin
  if exists (select 1 from pg_available_extensions where name = 'pg_cron') then
    create extension if not exists pg_cron;
    perform cron.schedule('workshops', '30 * * * *', 'select public.workshop_sweep()');
  end if;
end $$;
