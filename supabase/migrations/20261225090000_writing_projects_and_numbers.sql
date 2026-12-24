-- Typed code in 15 Compact lessons, a project for every path, the question of the day,
-- reports about questions, and counting without knowing who.

update public.lesson_xp set max_xp = max_xp + 10 where id between 101 and 109 or id between 111 and 116;
insert into public.lesson_xp values (301,60),(302,60),(303,60);

alter table public.learners
  drop constraint learners_pins_check,
  add constraint learners_pins_check check (
    cardinality(pins) <= 3 and pins <@ array['first','noon','midnight','compact','writer','local',
      'maker','e1','e2','e3','flawless','week','month','regular','five']);

-- Same as before, plus the projects, 301 to 399.
create or replace function public.get_profile(who text) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'name', l.name, 'look', l.look, 'pins', l.pins,
    'since', to_char(l.created_at at time zone 'utc', 'YYYY-MM'),
    'xp', (select coalesce(sum(e.xp), 0) from public.xp_events e where e.user_id = l.id),
    'lessons', (select count(*) from public.xp_events e
      where e.user_id = l.id and e.source ~ '^lesson:\d{1,2}$'),
    'compact', (select count(*) from public.xp_events e
      where e.user_id = l.id and e.source ~ '^lesson:1\d\d$'),
    'ecosystem', (select count(*) from public.xp_events e
      where e.user_id = l.id and e.source ~ '^lesson:2\d\d$'),
    'projects', (select count(*) from public.xp_events e
      where e.user_id = l.id and e.source ~ '^lesson:3\d\d$'),
    'dailies', public.whole(l.progress -> 'dailies', 9999),
    'perfects', public.whole(l.progress -> 'perfects', 9999),
    'best', public.whole(l.progress -> 'best', 9999),
    'exams', jsonb_build_object(
      'e1', public.whole(l.progress -> 'exams' -> 'e1', 100),
      'e2', public.whole(l.progress -> 'exams' -> 'e2', 100),
      'e3', public.whole(l.progress -> 'exams' -> 'e3', 100)))
  from public.learners l
  where lower(l.name) = lower(who) and l.open
$$;

-- These tables hold totals. No visitor, address, browser or time of day is ever written down.
create table public.counts (
  day date not null,
  what text not null,
  n int not null default 1,
  primary key (day, what)
);
create table public.question_votes (
  day date not null,
  question text not null,
  pick int not null check (pick between 0 and 3),
  n int not null default 1,
  primary key (day, question, pick)
);
create table public.question_reports (
  question text not null,
  lang text not null check (lang in ('en', 'tr')),
  reason text not null check (reason in ('wrong', 'unclear', 'typo')),
  n int not null default 1,
  last_day date not null default (now() at time zone 'utc')::date,
  primary key (question, lang, reason)
);
alter table public.counts enable row level security;
alter table public.question_votes enable row level security;
alter table public.question_reports enable row level security;
revoke all on public.counts, public.question_votes, public.question_reports from anon, authenticated;

-- A question is called lesson:step. Only real lessons count, and none has more than 20 steps.
create function public.is_question(q text) returns boolean
language sql stable security definer set search_path = '' as $$
  select coalesce(q ~ '^\d{1,3}:1?\d$'
    and exists (select 1 from public.lesson_xp l where l.id = split_part(q, ':', 1)::int), false)
$$;

create function public.count_event(what text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if what is null or not (
    what in ('visit', 'from:discord', 'from:telegram', 'from:x', 'from:github', 'from:zealy')
    or (what ~ '^(start|done):\d{1,3}$'
      and exists (select 1 from public.lesson_xp l where l.id = split_part(what, ':', 2)::int))
  ) then raise exception 'bad_event'; end if;
  insert into public.counts as c (day, what) values ((now() at time zone 'utc')::date, count_event.what)
  on conflict on constraint counts_pkey do update set n = c.n + 1 where c.n < 1000000;
end $$;

-- Adds a vote for today's question, or only reads the votes when pick is null.
create function public.answer_question(day date, question text, pick int default null) returns int[]
language plpgsql security definer set search_path = '' as $$
declare
  today date := (now() at time zone 'utc')::date;
begin
  if day is null or not public.is_question(question) then raise exception 'bad_question'; end if;
  if pick is not null then
    -- One day either side, for clocks that are a little off around midnight.
    if pick not between 0 and 3 or day not between today - 1 and today + 1 then
      raise exception 'bad_vote';
    end if;
    insert into public.question_votes as v (day, question, pick)
    values (answer_question.day, answer_question.question, answer_question.pick)
    on conflict on constraint question_votes_pkey do update set n = v.n + 1 where v.n < 1000000;
  end if;
  return array(
    select coalesce((select v.n from public.question_votes v where v.day = answer_question.day
      and v.question = answer_question.question and v.pick = o), 0)
    from generate_series(0, 3) o order by o);
end $$;

create function public.report_question(question text, lang text, reason text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_question(question) then raise exception 'bad_question'; end if;
  insert into public.question_reports as r (question, lang, reason)
  values (report_question.question, report_question.lang, report_question.reason)
  on conflict on constraint question_reports_pkey do update
    set n = r.n + 1, last_day = excluded.last_day where r.n < 1000000;
end $$;

-- What the numbers page shows. Totals only.
create function public.public_numbers() returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'learners', (select count(*) from public.learners),
    'visits', (select coalesce(sum(n), 0) from public.counts where what = 'visit'),
    'answers', (select coalesce(sum(n), 0) from public.question_votes),
    'days', (select coalesce(jsonb_agg(jsonb_build_object('day', day, 'n', n) order by day), '[]')
      from public.counts where what = 'visit' and day > (now() at time zone 'utc')::date - 30),
    'from', (select coalesce(jsonb_object_agg(place, n), '{}') from (
      select split_part(what, ':', 2) as place, sum(n) as n
      from public.counts where what like 'from:%' group by 1) f),
    'lessons', (select coalesce(jsonb_agg(jsonb_build_object(
        'id', id, 'started', started, 'done', done) order by id), '[]') from (
      select split_part(what, ':', 2)::int as id,
        coalesce(sum(n) filter (where what like 'start:%'), 0) as started,
        coalesce(sum(n) filter (where what like 'done:%'), 0) as done
      from public.counts where what like 'start:%' or what like 'done:%' group by 1) l),
    'reports', (select coalesce(jsonb_agg(jsonb_build_object(
        'question', question, 'lang', lang, 'reason', reason, 'n', n) order by n desc, question), '[]')
      from (select * from public.question_reports order by n desc, question limit 50) r))
$$;

revoke execute on function public.is_question(text), public.count_event(text),
  public.answer_question(date, text, int), public.report_question(text, text, text),
  public.public_numbers() from public, anon, authenticated;
grant execute on function public.count_event(text), public.answer_question(date, text, int),
  public.report_question(text, text, text), public.public_numbers() to anon, authenticated;
