-- Six more Compact lessons, the "Using Midnight" track, and a badge for each.
insert into public.lesson_xp values
  (111,50),(112,50),(113,50),(114,50),(115,50),(116,50),
  (201,40),(202,40),(203,40),(204,40),(205,40),(206,40),(207,40),(208,50);

alter table public.learners
  drop constraint learners_pins_check,
  add constraint learners_pins_check check (
    cardinality(pins) <= 3 and pins <@ array['first','noon','midnight','compact','writer','local',
      'e1','e2','e3','flawless','week','month','regular','five']);

-- Same as before, with the new track counted on its own. Compact is 101 to 199, the track 201 to 299.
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
