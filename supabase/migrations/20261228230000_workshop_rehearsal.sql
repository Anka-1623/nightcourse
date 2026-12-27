-- In a rehearsal the made-up people did too little: those in a real person's team never voted and never
-- helped to light the moon, and whoever went on quickly saw a room that hadn't answered anything.
-- Nearly all of them also chose the first option: Postgres uses one and the same number for `random()` in
-- the list and in `order by random()`, so whoever came first had a small one.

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
    select r.code, r.stage, h.team, r.slide * 1000 + h.number,
      -- every second one knows it, the others guess
      case when random() < 0.5 then coalesce((r.plan -> r.stage -> 'answers' ->> r.slide)::int, floor(random() * 2)::int)
        else floor(random() * 2)::int end
    from public.workshop_players h where h.room = r.code and h.bot and h.team is not null
      and not exists (select 1 from public.workshop_marks m
        where m.room = r.code and m.stage = r.stage and m.part = r.slide * 1000 + h.number)
    order by gen_random_uuid() limit 5
    on conflict do nothing;
    return;
  end if;
  if kind = 'show' then
    insert into public.workshop_marks (room, stage, team, part, value)
    select r.code, r.stage, h.team, h.number, d.team
    from public.workshop_players h cross join lateral (
      select x.team from public.workshop_designs(r, r.stage) x
      where x.team <> h.team order by random() + h.number * 0 limit 1) d
    where h.room = r.code and h.bot and not exists (select 1 from public.workshop_marks m
      where m.room = r.code and m.stage = r.stage and m.part = h.number)
    order by gen_random_uuid() limit 3
    on conflict do nothing;
    return;
  end if;
  if kind = 'together' then
    insert into public.workshop_marks (room, stage, team, part, value)
    select r.code, r.stage, h.team, h.number, 0
    from public.workshop_players h where h.room = r.code and h.bot and h.team is not null
      and not exists (select 1 from public.workshop_marks m
        where m.room = r.code and m.stage = r.stage and m.part = h.number)
    order by gen_random_uuid() limit 3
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
    order by gen_random_uuid() limit 3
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
  -- whoever clicks through a rehearsal quickly still sees what a full room would have done
  if r.rehearsal and (action = 'next' and value = r.stage or action = 'show' and other = r.slide) then
    r.held_at := null;
    for n in 1..30 loop perform public.workshop_bots(r); end loop;
  end if;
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
