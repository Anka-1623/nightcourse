-- Eight lessons for beginners, five more on Compact, and a badge for the first evening.
insert into public.lesson_xp values
  (501,50),(502,50),(503,50),(504,50),(505,50),(506,50),(507,50),(508,50),
  (117,50),(118,50),(119,50),(120,50),(121,50);

alter table public.learners
  drop constraint learners_pins_check,
  add constraint learners_pins_check check (
    cardinality(pins) <= 3 and pins <@ array['first','starter','noon','midnight','compact','writer',
      'builder','local','maker','e1','e2','e3','flawless','week','month','regular','five']);

-- Same as before, plus the lessons for beginners, 501 to 599.
create or replace function public.get_profile(who text) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'name', l.name, 'look', l.look, 'pins', l.pins,
    'since', to_char(l.created_at at time zone 'utc', 'YYYY-MM'),
    'xp', (select coalesce(sum(e.xp), 0) from public.xp_events e where e.user_id = l.id),
    'lessons', (select count(*) from public.xp_events e
      where e.user_id = l.id and e.source ~ '^lesson:\d{1,2}$'),
    'basics', (select count(*) from public.xp_events e
      where e.user_id = l.id and e.source ~ '^lesson:5\d\d$'),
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
