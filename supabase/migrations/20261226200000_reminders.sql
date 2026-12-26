-- An evening reminder for people who ask for one. A row says where a browser can be reached, not who
-- it belongs to: no account, name or address is stored with it.

-- The address comes from the browser's own push service. No other host is accepted, because the
-- function that sends reminders calls whatever is in here.
create table public.reminders (
  endpoint text primary key check (length(endpoint) <= 1000 and endpoint ~ ('^https://('
    || 'fcm\.googleapis\.com|([a-z0-9-]+\.)*push\.services\.mozilla\.com|'
    || '([a-z0-9-]+\.)*push\.apple\.com|([a-z0-9-]+\.)*notify\.windows\.com)/[^\s]+$')),
  -- Minutes ahead of UTC.
  utc_offset int not null check (utc_offset between -720 and 840),
  -- Both are the learner's own date.
  last_day date not null,
  sent_day date
);

-- One row. The function makes the keys when it's called for the first time.
create table public.reminder_setup (
  only_row boolean primary key default true check (only_row),
  token uuid not null default gen_random_uuid(),
  -- Where the function lives. Nothing is sent while this is empty.
  url text,
  public_key text,
  private_key jsonb
);
insert into public.reminder_setup default values;

alter table public.reminders enable row level security;
alter table public.reminder_setup enable row level security;
revoke all on public.reminders, public.reminder_setup from public, anon, authenticated;
grant select, delete on public.reminders to service_role;
grant select, update on public.reminder_setup to service_role;

create function public.reminder_key() returns text
language sql stable security definer set search_path = '' as $$
  select s.public_key from public.reminder_setup s
$$;

-- Turns reminders on, or tells a running one that they studied. Whoever calls this is here right now,
-- so the last day is today or, if they haven't done anything yet, yesterday.
create function public.set_reminder(endpoint text, utc_offset int, last_day date) returns void
language plpgsql security definer set search_path = '' as $$
declare
  today date := (now() at time zone 'utc' + make_interval(mins => utc_offset))::date;
begin
  if (select count(*) from public.reminders) >= 50000
    and not exists (select 1 from public.reminders r where r.endpoint = set_reminder.endpoint) then
    raise exception 'full';
  end if;
  insert into public.reminders as r (endpoint, utc_offset, last_day)
  values (set_reminder.endpoint, set_reminder.utc_offset,
    least(today, greatest(today - 1, set_reminder.last_day)))
  on conflict on constraint reminders_pkey do update
    set utc_offset = excluded.utc_offset, last_day = greatest(r.last_day, excluded.last_day);
end $$;

create function public.stop_reminder(endpoint text) returns void
language sql security definer set search_path = '' as $$
  delete from public.reminders r where r.endpoint = stop_reminder.endpoint
$$;

-- Who should hear from us now: it's evening there, they haven't studied today and weren't told yet.
-- After a week without them we stop.
create function public.is_due(r public.reminders, at timestamptz) returns boolean
language sql immutable set search_path = '' as $$
  select extract(hour from t.here) in (19, 20)
    and r.last_day between t.here::date - 7 and t.here::date - 1
    and (r.sent_day is null or r.sent_day < t.here::date)
  from (select at at time zone 'utc' + make_interval(mins => r.utc_offset) as here) t
$$;

-- Takes the next ones and marks them, so nobody is told twice.
create function public.take_reminders(at timestamptz default now()) returns setof text
language plpgsql security definer set search_path = '' as $$
begin
  delete from public.reminders r where r.last_day < at::date - 90;
  return query
    update public.reminders r
    set sent_day = (at at time zone 'utc' + make_interval(mins => r.utc_offset))::date
    where r.endpoint in (
      select d.endpoint from public.reminders d where public.is_due(d, at)
      limit 200 for update skip locked)
    returning r.endpoint;
end $$;

revoke execute on function public.reminder_key(), public.set_reminder(text, int, date),
  public.stop_reminder(text), public.is_due(public.reminders, timestamptz),
  public.take_reminders(timestamptz) from public, anon, authenticated;
grant execute on function public.reminder_key(), public.set_reminder(text, int, date),
  public.stop_reminder(text) to anon, authenticated;
grant execute on function public.take_reminders(timestamptz) to service_role;

-- Every hour, wake the function up if there's something to send. A plain Postgres has neither
-- extension, and the tests run on one.
do $$ begin
  if exists (select 1 from pg_available_extensions where name = 'pg_cron')
    and exists (select 1 from pg_available_extensions where name = 'pg_net') then
    create extension if not exists pg_cron;
    create extension if not exists pg_net;
    perform cron.schedule('reminders', '0 * * * *', $job$
      select net.http_post(url := s.url, headers := jsonb_build_object('x-token', s.token),
        timeout_milliseconds := 60000)
      from public.reminder_setup s
      where s.url is not null
        and exists (select 1 from public.reminders r where public.is_due(r, now()))
    $job$);
  end if;
end $$;
