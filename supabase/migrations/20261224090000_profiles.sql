-- Profiles: a drawn moon, up to three pinned badges, and a page others can open if you allow it.

alter table public.learners
  add column look text check (look ~ '^[0-7][0-6][0-2]$'),
  add column pins text[] not null default '{}' check (
    cardinality(pins) <= 3 and pins <@ array['first','noon','midnight','compact','e1','e2','e3',
      'flawless','week','month','regular','five']),
  add column open boolean not null default false;

-- Saved progress comes from browsers, so numbers in it are checked before anyone else sees them.
create function public.whole(v jsonb, top int) returns int
language sql immutable set search_path = '' as $$
  select case when jsonb_typeof(v) = 'number'
    then least(top, greatest(0, trunc(v::text::numeric)))::int else 0 end
$$;

-- Same as before, and it also returns the profile.
alter function public.sync_progress(jsonb) rename to save_progress;
revoke execute on function public.save_progress(jsonb) from public, anon, authenticated;
create function public.sync_progress(p jsonb default null) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  saved jsonb := public.save_progress(p);
begin
  return saved || (select jsonb_build_object('look', l.look, 'pins', l.pins, 'open', l.open)
    from public.learners l where l.id = auth.uid());
end $$;

create function public.set_profile(new_look text, new_pins text[], new_open boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'not_signed_in'; end if;
  insert into public.learners (id, look, pins, open)
  values (auth.uid(), new_look, coalesce(new_pins, '{}'), coalesce(new_open, false))
  on conflict (id) do update
    set look = excluded.look, pins = excluded.pins, open = excluded.open;
end $$;

-- One open profile, or nothing. A closed profile and an unknown name look the same.
create function public.get_profile(who text) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'name', l.name, 'look', l.look, 'pins', l.pins,
    'since', to_char(l.created_at at time zone 'utc', 'YYYY-MM'),
    'xp', (select coalesce(sum(e.xp), 0) from public.xp_events e where e.user_id = l.id),
    'lessons', (select count(*) from public.xp_events e
      where e.user_id = l.id and e.source ~ '^lesson:\d{1,2}$'),
    'compact', (select count(*) from public.xp_events e
      where e.user_id = l.id and e.source ~ '^lesson:\d{3}$'),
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

drop function public.leaderboard();
create function public.leaderboard()
returns table (place bigint, name text, week_xp bigint, total_xp bigint, me boolean,
  look text, open boolean)
language sql stable security definer set search_path = '' as $$
  with week as (
    select e.user_id, sum(e.xp) as xp from public.xp_events e
    where e.earned_at >= date_trunc('week', now() at time zone 'utc') at time zone 'utc'
    group by e.user_id having sum(e.xp) > 0
  ), ranked as (
    select rank() over (order by w.xp desc) as place, l.id, l.name, l.look, l.open, w.xp
    from week w join public.learners l on l.id = w.user_id
    where l.name is not null
  )
  select r.place, r.name, r.xp,
    (select sum(t.xp) from public.xp_events t where t.user_id = r.id),
    r.id is not distinct from auth.uid(), r.look, r.open
  from ranked r
  where r.place <= 50 or r.id = auth.uid()
  order by r.place, lower(r.name)
  limit 101
$$;

revoke execute on function public.whole(jsonb, int), public.sync_progress(jsonb),
  public.set_profile(text, text[], boolean), public.get_profile(text), public.leaderboard()
  from public, anon, authenticated;
grant execute on function public.sync_progress(jsonb),
  public.set_profile(text, text[], boolean) to authenticated;
grant execute on function public.get_profile(text), public.leaderboard() to anon, authenticated;
