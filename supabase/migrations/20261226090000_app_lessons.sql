-- Nine lessons on building an app, a project for them, and a badge.
insert into public.lesson_xp values
  (304,60),(401,50),(402,50),(403,50),(404,50),(405,50),(406,50),(407,50),(408,50),(409,50);

alter table public.learners
  drop constraint learners_pins_check,
  add constraint learners_pins_check check (
    cardinality(pins) <= 3 and pins <@ array['first','noon','midnight','compact','writer','builder',
      'local','maker','e1','e2','e3','flawless','week','month','regular','five']);

-- Same as before, plus the lessons on building an app, 401 to 499.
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
    'app', (select count(*) from public.xp_events e
      where e.user_id = l.id and e.source ~ '^lesson:4\d\d$'),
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
