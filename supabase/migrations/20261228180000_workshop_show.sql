-- A draw that the whole room watches, slides that the host turns, and five new things to do:
--   vote    the room answers one question after the other, and the host reveals each answer
--   sort    everyone puts cards into the right pile
--   order   the team puts the cards on its screens in order
--   design  the team decides what an app shows, proves and keeps private
--   show    the teams present their designs, and everybody votes for one
-- Nobody types a text here either. The database keeps numbers, and the site knows what they mean.

-- Where the host is within a stage: the slide, the question or the team on stage.
alter table public.workshop_rooms add column slide int not null default 0;
-- Whether the answer, or the result, can be seen.
alter table public.workshop_rooms add column shown boolean not null default false;
-- Takes part on a computer. The draw spreads those out, because typing is easier there.
alter table public.workshop_players add column desk boolean not null default false;

-- ---------- inside ----------

-- In these stages `part` is a person's number. In a vote it's 1000 for every question before, plus the number.
create or replace function public.workshop_alone(kind text) returns boolean
language sql immutable set search_path = '' as $$
  select kind in ('try', 'quiz', 'sort', 'raid', 'together', 'show')
$$;

create or replace function public.workshop_view(r public.workshop_rooms) returns jsonb
language sql stable set search_path = '' as $$
  select jsonb_build_object(
    'code', r.code, 'theme', r.theme, 'stage', r.stage, 'rehearsal', r.rehearsal,
    'held', r.held_at is not null, 'ended', r.ended_at is not null,
    'left', ceil(extract(epoch from r.ends_at - coalesce(r.held_at, now())))::int,
    'slide', r.slide, 'shown', r.shown,
    -- how long ago the teams were drawn, so that every screen tells it at the same moment
    'drawn', case when r.stage = 0 and r.plan -> 0 ->> 'kind' = 'seats'
      then floor(1000 * extract(epoch from clock_timestamp() - r.started_at))::bigint end,
    'tables', (select count(*) from public.workshop_teams t where t.room = r.code),
    'here', (select count(*) from public.workshop_players p where p.room = r.code
      and (p.bot or p.seen_at > now() - interval '3 minutes')),
    'top', (select coalesce(jsonb_agg(jsonb_build_object('team', x.team, 'points', x.points)
        order by x.points desc, x.team), '[]')
      from (select * from public.workshop_totals(r) t where t.points > 0
        order by t.points desc, t.team limit 3) x))
$$;

-- Puts everyone who's here into teams of the same size, people with a computer first.
create function public.workshop_draw(r public.workshop_rooms, n int) returns void
language sql set search_path = '' as $$
  update public.workshop_players p set team = s.team from (
    select q.token, 1 + (row_number() over (order by q.bot, q.desk desc, random()) - 1) % n as team
    from public.workshop_players q where q.room = r.code
      and (q.bot or q.seen_at > now() - interval '3 minutes')) s
    where p.token = s.token
$$;

-- The designs of the latest `design` stage before stage s. `picks` holds the idea first, then every fact.
create function public.workshop_designs(r public.workshop_rooms, s int) returns table (team int, picks int[])
language sql stable set search_path = '' as $$
  select m.team, array_agg(m.value order by m.part)
  from public.workshop_marks m
  join lateral (select max(p.ordinality)::int - 1 as stage, max((p.value ->> 'parts')::int) as parts
    from jsonb_array_elements(r.plan) with ordinality p
    where p.value ->> 'kind' = 'design' and p.ordinality <= s) d on m.stage = d.stage
  where m.room = r.code
  group by m.team, d.parts having count(*) = d.parts
$$;

create or replace function public.workshop_progress(r public.workshop_rooms, s int)
returns table (team int, points int, done numeric)
language sql stable set search_path = '' as $$
  with plan as (
    select r.plan -> s ->> 'kind' as kind, (r.plan -> s ->> 'parts')::int as parts,
      r.plan -> s -> 'answers' as answers,
      -- in a vote only the questions so far count, and an answer only once it's revealed
      r.slide + 1 as asked, r.slide + r.shown::int as revealed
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
          and m.stage = s and m.team = t.team and m.part = h.number))::int as missing,
      v.answered, v.correct, v.people, p.asked,
      (select count(*) from jsonb_array_elements(p.answers) a where jsonb_typeof(a) = 'number')::int as scored
    from public.workshop_teams t cross join plan p
    left join lateral (
      select count(*)::int as answered,
        (count(*) filter (where m.part / 1000 < p.revealed
          and p.answers -> (m.part / 1000) = to_jsonb(m.value)))::int as correct,
        greatest(count(distinct m.part % 1000),
          (select count(*) from public.workshop_here(r) h where h.team = t.team), 1)::int as people
      from public.workshop_marks m
      where p.kind = 'vote' and m.room = r.code and m.stage = s and m.team = t.team) v on true
    where t.room = r.code
  ), shares as (
    select b.*, case
      when b.kind in ('seats', 'talk') then 0
      when b.kind = 'vote' then least(1, b.answered::numeric / (b.asked * b.people))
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
      when 'vote' then coalesce(round(100.0 * x.correct / nullif(x.scored * x.people, 0)), 0)
      when 'quiz' then coalesce(round(100.0 * x.worth / nullif(x.parts * (x.got + x.missing), 0)), 0)
      when 'sort' then coalesce(round(100.0 * x.worth / nullif(x.parts * (x.got + x.missing), 0)), 0)
      when 'try' then round(100 * x.share)
      when 'together' then round(100 * x.share)
      -- there's no prize for deciding quickly
      when 'design' then round(100 * x.share)
      -- 10 for everyone who chose this team, and nobody hears it before the result is shown
      when 'show' then case when r.shown then least(100, 10 * (
        select count(*) from public.workshop_marks m
        where m.room = r.code and m.stage = s and m.value = x.team)) else 0 end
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

-- What a `vote` or a `show` came to. Nothing before it's revealed.
create function public.workshop_tally(r public.workshop_rooms) returns jsonb
language sql stable set search_path = '' as $$
  select case when r.shown then (select coalesce(jsonb_object_agg(x.value, x.n), '{}') from (
    select m.value, count(*) as n from public.workshop_marks m
    where m.room = r.code and m.stage = r.stage
      and (r.plan -> r.stage ->> 'kind' = 'show' or m.part / 1000 = r.slide)
    group by m.value) x) end
$$;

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
  if kind = 'vote' then
    if r.shown then return; end if;
    insert into public.workshop_marks (room, stage, team, part, value)
    select r.code, r.stage, h.team, r.slide * 1000 + h.number, floor(random() * 2)::int
    from public.workshop_here(r) h where h.bot and not exists (select 1 from public.workshop_marks m
      where m.room = r.code and m.stage = r.stage and m.part = r.slide * 1000 + h.number)
    order by random() limit 5
    on conflict do nothing;
    return;
  end if;
  if kind = 'show' then
    insert into public.workshop_marks (room, stage, team, part, value)
    select r.code, r.stage, h.team, h.number, d.team
    from public.workshop_here(r) h cross join lateral (
      select x.team from public.workshop_designs(r, r.stage) x
      where x.team <> h.team order by random() + h.number * 0 limit 1) d
    where h.bot and not exists (select 1 from public.workshop_marks m
      where m.room = r.code and m.stage = r.stage and m.part = h.number)
    order by random() limit 3
    on conflict do nothing;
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
    order by random() limit case when kind in ('order', 'design') then 3 else 1 end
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
    values (r.code, r.stage, t.team, t.got, case
      when kind = 'design' then floor(random() * 3)::int
      when kind <> 'crack' then 0
      when t.got = 0 then t.secret else t.second end)
    on conflict do nothing;
  end loop;
end $$;

-- ---------- the host ----------

create or replace function public.workshop_open(theme text, plan jsonb, books jsonb, team_size int, rehearsal boolean)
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
          ('seats', 'talk', 'try', 'quiz', 'pieces', 'crack', 'write', 'seal', 'raid', 'together',
           'vote', 'sort', 'order', 'design', 'show')
        or coalesce(s ->> 'parts', '') !~ '^[1-9]$' or coalesce(s ->> 'minutes', '') !~ '^[1-9]\d?$'
        -- the right option of every question in a vote, or null where there is none
        or s ->> 'kind' = 'vote' and coalesce(s ->> 'answers', '') !~ '^\[([0-3]|null)(, ([0-3]|null)){0,8}\]$')
    or exists (select 1 from jsonb_array_elements(plan) s where s ->> 'kind' = 'vote'
      and jsonb_array_length(s -> 'answers') <> (s ->> 'parts')::int)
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
          'parts', (s.value ->> 'parts')::int, 'minutes', (s.value ->> 'minutes')::int)
          || case when s.value ->> 'kind' = 'vote' then jsonb_build_object('answers', s.value -> 'answers')
            else '{}' end order by s.ordinality)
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

create or replace function public.workshop_control(room_code text, action text, value int default null, other int default null)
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
        perform public.workshop_draw(r, n);
      else
        r.shown := true; -- what wasn't revealed counts now
        perform public.workshop_freeze(r);
      end if;
      if r.stage + 1 >= jsonb_array_length(r.plan) then
        perform public.workshop_finish(r);
      else
        update public.workshop_rooms w set stage = r.stage + 1, slide = 0, shown = false, held_at = null,
          started_at = coalesce(w.started_at, now()),
          ends_at = now() + make_interval(mins => (r.plan -> (r.stage + 1) ->> 'minutes')::int)
          where w.code = r.code;
      end if;
      update public.workshop_teams t set help_at = null where t.room = r.code;
    when 'back' then
      if r.stage < 1 or value is distinct from r.stage then return; end if;
      delete from public.workshop_scores s where s.room = r.code and s.stage >= r.stage - 1;
      update public.workshop_rooms w set stage = r.stage - 1, slide = 0, shown = false, held_at = null,
        ends_at = now() + make_interval(mins => (r.plan -> (r.stage - 1) ->> 'minutes')::int)
        where w.code = r.code;
    when 'redraw' then
      -- only while people look for their table
      if r.stage <> 0 or r.plan -> 0 ->> 'kind' <> 'seats' then return; end if;
      select count(*) into n from public.workshop_teams t where t.room = r.code;
      perform public.workshop_draw(r, n);
      update public.workshop_rooms w set started_at = now(), held_at = null,
        ends_at = now() + make_interval(mins => (r.plan -> 0 ->> 'minutes')::int) where w.code = r.code;
    when 'slide' then
      -- `other` is the slide the host was looking at
      if r.stage < 0 or other is distinct from r.slide or value is null or value < 0 then return; end if;
      n := case r.plan -> r.stage ->> 'kind'
        when 'talk' then (r.plan -> r.stage ->> 'parts')::int
        when 'vote' then (r.plan -> r.stage ->> 'parts')::int
        -- one more than there are designs, for the vote at the end
        when 'show' then 1 + (select count(*) from public.workshop_designs(r, r.stage))::int
        else 1 end;
      if value >= n then return; end if;
      -- going back shows the answer again
      update public.workshop_rooms w set slide = value,
        shown = value < r.slide and r.plan -> r.stage ->> 'kind' = 'vote' where w.code = r.code;
    when 'show' then
      if other is distinct from r.slide or not coalesce(r.plan -> r.stage ->> 'kind' in ('vote', 'show'), false)
        then return; end if;
      update public.workshop_rooms w set shown = true where w.code = r.code;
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
      else
        r.shown := true;
        perform public.workshop_finish(r);
      end if;
    else raise exception 'bad_action';
  end case;
end $$;

create or replace function public.workshop_screen(room_code text) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  r public.workshop_rooms := public.workshop_room(room_code);
  kind text := r.plan -> r.stage ->> 'kind';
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
    'names', case when r.stage = -1 or r.stage = 0 and kind = 'seats' then public.workshop_names(r) end,
    -- who was drawn into which team
    'seated', case when r.stage = 0 and kind = 'seats' then (
      select coalesce(jsonb_agg(jsonb_build_object('number', p.number, 'team', p.team) order by p.number), '[]')
      from public.workshop_players p where p.room = r.code and p.team is not null) end,
    'waves', case when r.stage = -1 then (select coalesce(jsonb_agg(jsonb_build_object('number', p.number,
        'at', floor(1000 * extract(epoch from p.waved_at))::bigint) order by p.waved_at), '[]')
      from public.workshop_players p where p.room = r.code and p.waved_at > now() - interval '10 seconds') end,
    'vaults', (select coalesce(jsonb_agg(jsonb_build_object('team', v.team, 'by', (
        select b.team from public.workshop_breaks b where b.room = r.code and b.target = v.team
        order by b.at limit 1)) order by v.team desc), '[]') from public.workshop_vaults(r) v),
    'designs', case when kind = 'show' then (select coalesce(jsonb_agg(to_jsonb(d) order by d.team), '[]')
      from public.workshop_designs(r, r.stage) d) end,
    'tally', public.workshop_tally(r),
    'lit', (select count(*) from public.workshop_marks m where m.room = r.code and m.stage = r.stage
      and (kind is distinct from 'vote' or m.part / 1000 = r.slide)),
    'right', case when kind not in ('vote', 'show') then (select sum(m.value)
      from public.workshop_marks m where m.room = r.code and m.stage = r.stage) end);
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
    -- answers to this question, or people who'd like to hear this slide again
    'lit', (select count(*) from public.workshop_marks m where m.room = r.code and m.stage = r.stage
      and (m.part / 1000 = r.slide or r.plan -> r.stage ->> 'kind' not in ('talk', 'vote'))),
    'designs', case when r.plan -> r.stage ->> 'kind' = 'show' then (
      select coalesce(jsonb_agg(to_jsonb(d) order by d.team), '[]') from public.workshop_designs(r, r.stage) d) end,
    'people', (select coalesce(jsonb_agg(jsonb_build_object('number', p.number, 'team', p.team, 'bot', p.bot,
        'desk', p.desk, 'here', p.bot or p.seen_at > now() - interval '3 minutes') order by p.number), '[]')
      from public.workshop_players p where p.room = r.code));
end $$;

-- ---------- taking part ----------

drop function public.workshop_join(text);
create function public.workshop_join(room_code text, desk boolean default false) returns jsonb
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
  -- one seat per account, so another device or a second scan leads back to it
  update public.workshop_players p set seen_at = now(), desk = coalesce(workshop_join.desk, false)
    where p.room = r.code and p.learner = who returning * into me;
  if me.token is not null then return jsonb_build_object('code', r.code, 'token', me.token); end if;
  if r.ended_at is not null then raise exception 'over'; end if;
  if not exists (select 1 from public.learners l where l.id = who and l.name is not null) then
    raise exception 'no_name';
  end if;
  select count(*) into size from public.workshop_players p where p.room = r.code;
  if size >= 120 then raise exception 'full'; end if;
  insert into public.workshop_players (room, number, learner, desk, team)
  values (r.code,
    (select coalesce(max(p.number), -1) + 1 from public.workshop_players p where p.room = r.code),
    who, coalesce(workshop_join.desk, false),
    -- late, so straight into the smallest team
    case when r.stage >= 0 then (select t.team from public.workshop_teams t where t.room = r.code
      order by (select count(*) from public.workshop_here(r) h where h.team = t.team), t.team limit 1) end)
  returning * into me;
  return jsonb_build_object('code', r.code, 'token', me.token);
end $$;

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
    'desks', (select coalesce(jsonb_agg(p.number order by p.number), '[]') from public.workshop_players p
      where p.room = r.code and p.team = me.team and p.desk),
    'points', (select p.points from public.workshop_totals(r) p where p.team = me.team),
    -- what the others voted for is nobody's business, not even in the same team
    'done', (select coalesce(jsonb_object_agg(m.part, m.value), '{}') from public.workshop_marks m
      where m.room = r.code and m.stage = r.stage and m.team = me.team
        and (coalesce(kind, '') not in ('talk', 'vote', 'show') or m.part % 1000 = me.number)),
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
    when kind = 'vote' then jsonb_build_object('tally', public.workshop_tally(r))
    when kind = 'show' then jsonb_build_object('tally', public.workshop_tally(r), 'designs', (
      select coalesce(jsonb_agg(to_jsonb(d) order by d.team), '[]') from public.workshop_designs(r, r.stage) d))
    else '{}' end;
end $$;

create or replace function public.workshop_mark(player uuid, at_stage int, part int default 0, value int default 0)
returns void
language plpgsql security definer set search_path = '' as $$
declare
  me public.workshop_players := public.workshop_turn(player, at_stage,
    array['try', 'quiz', 'pieces', 'crack', 'write', 'raid', 'together',
      'talk', 'vote', 'sort', 'order', 'design', 'show']);
  r public.workshop_rooms;
  s jsonb;
  kind text;
  parts int;
begin
  select * into r from public.workshop_rooms w where w.code = me.room;
  s := r.plan -> r.stage;
  kind := s ->> 'kind';
  parts := (s ->> 'parts')::int;

  if kind in ('talk', 'vote') then
    -- here `part` is the slide or the question that was on the screen
    if part is distinct from r.slide or kind = 'vote' and r.shown then raise exception 'too_late'; end if;
    part := r.slide * 1000 + me.number;
    if kind = 'vote' and coalesce(value, -1) not between 0 and 3 then raise exception 'bad_part'; end if;
    if kind = 'talk' and value = 0 then
      delete from public.workshop_marks m where m.room = me.room and m.stage = at_stage and m.team = me.team
        and m.part = workshop_mark.part;
      return;
    end if;
  elsif public.workshop_alone(kind) then part := me.number;
  elsif part is null or part not between 0 and parts - 1 then raise exception 'bad_part';
  end if;

  if kind = 'crack' and not exists (select 1 from public.workshop_teams t
    where t.room = me.room and t.team = me.team
      and value = case part when 0 then t.secret when 1 then t.second end) then raise exception 'wrong'; end if;
  if kind = 'order' then
    -- one card at a time, or two people could both be next
    perform 1 from public.workshop_teams t where t.room = me.room and t.team = me.team for update;
    if part > (select count(*) from public.workshop_marks m
      where m.room = me.room and m.stage = at_stage and m.team = me.team) then raise exception 'wrong'; end if;
  end if;
  if kind = 'show' and (r.shown or value is not distinct from me.team or not exists (
    select 1 from public.workshop_designs(r, at_stage) d where d.team = value)) then
    raise exception '%', case when r.shown then 'too_late' else 'wrong' end;
  end if;
  if kind = 'design' then
    if coalesce(value, -1) not between 0 and 8 or part > 0 and value > 2 then raise exception 'bad_part'; end if;
    -- another idea has other facts
    if part = 0 then
      delete from public.workshop_marks m where m.room = me.room and m.stage = at_stage and m.team = me.team
        and exists (select 1 from public.workshop_marks o where o.room = me.room and o.stage = at_stage
          and o.team = me.team and o.part = 0 and o.value <> workshop_mark.value);
    elsif not exists (select 1 from public.workshop_marks m where m.room = me.room and m.stage = at_stage
      and m.team = me.team and m.part = 0) then raise exception 'wrong';
    end if;
  end if;

  insert into public.workshop_marks as m (room, stage, team, part, value)
  values (me.room, at_stage, me.team, part,
    case when kind in ('crack', 'talk', 'vote', 'design', 'show') then coalesce(value, 0)
      else least(greatest(coalesce(value, 0), 0), parts) end)
  -- a choice can be changed, a result can't
  on conflict on constraint workshop_marks_pkey do update set value = excluded.value
    where kind in ('vote', 'design', 'show');
end $$;

create or replace function public.workshop_hint(player uuid, at_stage int, hint int) returns void
language plpgsql security definer set search_path = '' as $$
declare me public.workshop_players := public.workshop_turn(player, at_stage,
  array['try', 'quiz', 'sort', 'pieces', 'crack', 'write', 'order', 'seal', 'raid']);
begin
  if hint is null or hint not between 1 and 3 then raise exception 'bad_part'; end if;
  insert into public.workshop_extras as e (room, stage, team, part, value)
  values (me.room, at_stage, me.team, -1, 1)
  on conflict on constraint workshop_extras_pkey do update set value = greatest(e.value, least(hint, e.value + 1));
end $$;

create or replace function public.workshop_extra(player uuid, at_stage int, good boolean) returns void
language plpgsql security definer set search_path = '' as $$
declare
  me public.workshop_players := public.workshop_turn(player, at_stage,
    array['try', 'quiz', 'sort', 'pieces', 'crack', 'write', 'order', 'seal']);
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

-- ---------- who may call what ----------

revoke execute on function public.workshop_draw(public.workshop_rooms, int),
  public.workshop_designs(public.workshop_rooms, int), public.workshop_tally(public.workshop_rooms)
  from public, anon, authenticated;
revoke execute on function public.workshop_join(text, boolean) from public, anon;
grant execute on function public.workshop_join(text, boolean) to authenticated;
