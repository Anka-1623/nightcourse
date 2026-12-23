-- Accounts, saved progress and the weekly league.
-- Browsers never touch these tables. They only call the four functions at the bottom.

create table public.lesson_xp (
  id int primary key,
  max_xp int not null
);
insert into public.lesson_xp values
  (1,50),(2,60),(3,50),(4,40),(5,40),(6,40),(7,40),(8,40),(9,50),(10,40),(11,40),(12,30),
  (13,30),(14,30),(15,30),(16,30),(17,40),(18,40),(19,40),(20,30),(21,40),(22,40),(23,40),
  (101,40),(102,40),(103,40),(104,40),(105,40),(106,50);

create table public.learners (
  id uuid primary key references auth.users on delete cascade,
  name text check (name ~ '^[A-Za-z0-9_]{3,20}$'),
  progress jsonb not null default '{}',
  created_at timestamptz not null default now()
);
create unique index learners_name on public.learners (lower(name));

-- One row per thing that paid XP, so nothing pays twice.
create table public.xp_events (
  user_id uuid not null references public.learners on delete cascade,
  source text not null,
  xp int not null check (xp between 0 and 60),
  earned_at timestamptz not null default now(),
  primary key (user_id, source)
);
create index xp_events_earned_at on public.xp_events (earned_at);

alter table public.lesson_xp enable row level security;
alter table public.learners enable row level security;
alter table public.xp_events enable row level security;
revoke all on public.lesson_xp, public.learners, public.xp_events from anon, authenticated;

-- Saves progress (or only reads it when p is null) and credits XP that is new.
create function public.sync_progress(p jsonb default null) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
  today date := (now() at time zone 'utc')::date;
  day text := p -> 'daily' ->> 'day';
begin
  if me is null then raise exception 'not_signed_in'; end if;
  insert into public.learners (id) values (me) on conflict do nothing;

  if p is not null then
    if jsonb_typeof(p) <> 'object' or octet_length(p::text) > 20000 then
      raise exception 'bad_progress';
    end if;
    update public.learners set progress = p where id = me;

    insert into public.xp_events (user_id, source, xp)
    select me, 'lesson:' || l.id, least(l.max_xp, greatest(0, coalesce(
      case when jsonb_typeof(p -> 'earned' -> l.id::text) = 'number'
        then (p -> 'earned' ->> l.id::text)::numeric end,
      l.max_xp / 2)))::int
    from public.lesson_xp l
    where p -> 'done' @> to_jsonb(l.id)
    on conflict do nothing;

    -- The learner's date can be a day away from UTC.
    if day ~ '^\d{4}-\d\d-\d\d$' and day::date between today - 1 and today + 1
      and jsonb_typeof(p -> 'daily' -> 'xp') = 'number' then
      insert into public.xp_events (user_id, source, xp)
      values (me, 'daily:' || day, least(50, greatest(0, (p -> 'daily' ->> 'xp')::numeric))::int)
      on conflict do nothing;
    end if;
  end if;

  return (
    select jsonb_build_object('name', l.name, 'progress', l.progress,
      'xp', coalesce((select sum(e.xp) from public.xp_events e where e.user_id = me), 0))
    from public.learners l where l.id = me
  );
end $$;

create function public.set_name(new_name text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'not_signed_in'; end if;
  if new_name is null or new_name !~ '^[A-Za-z0-9_]{3,20}$' then raise exception 'bad_name'; end if;
  if new_name ~* '(midnight|nightforce|nightcourse|shielded|official|admin|moderator)' then
    raise exception 'reserved_name';
  end if;
  insert into public.learners (id, name) values (auth.uid(), new_name)
  on conflict (id) do update set name = excluded.name;
exception when unique_violation then
  raise exception 'name_taken';
end $$;

-- This week's first 50, plus the caller. Only people who chose a name are listed.
create function public.leaderboard()
returns table (place bigint, name text, week_xp bigint, total_xp bigint, me boolean)
language sql stable security definer set search_path = '' as $$
  with week as (
    select e.user_id, sum(e.xp) as xp from public.xp_events e
    where e.earned_at >= date_trunc('week', now() at time zone 'utc') at time zone 'utc'
    group by e.user_id having sum(e.xp) > 0
  ), ranked as (
    select rank() over (order by w.xp desc) as place, l.id, l.name, w.xp
    from week w join public.learners l on l.id = w.user_id
    where l.name is not null
  )
  select r.place, r.name, r.xp,
    (select sum(t.xp) from public.xp_events t where t.user_id = r.id),
    r.id is not distinct from auth.uid()
  from ranked r
  where r.place <= 50 or r.id = auth.uid()
  order by r.place, lower(r.name)
  limit 101
$$;

create function public.delete_account() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'not_signed_in'; end if;
  delete from auth.users where id = auth.uid();
end $$;

revoke execute on function public.sync_progress(jsonb), public.set_name(text),
  public.leaderboard(), public.delete_account() from public, anon, authenticated;
grant execute on function public.sync_progress(jsonb), public.set_name(text),
  public.delete_account() to authenticated;
grant execute on function public.leaderboard() to anon, authenticated;
