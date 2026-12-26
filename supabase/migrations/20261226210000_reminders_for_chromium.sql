-- Chrome gives out addresses at fcm.googleapis.com, Chromium at jmt17.google.com. Both are Google's.
alter table public.reminders
  drop constraint reminders_endpoint_check,
  add constraint reminders_endpoint_check check (length(endpoint) <= 1000 and endpoint ~ ('^https://('
    || 'fcm\.googleapis\.com|jmt17\.google\.com|([a-z0-9-]+\.)*push\.services\.mozilla\.com|'
    || '([a-z0-9-]+\.)*push\.apple\.com|([a-z0-9-]+\.)*notify\.windows\.com)/[^\s]+$'));
