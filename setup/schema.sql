-- وقفة + زاد: قاعدة البيانات كاملة
-- شغّل الملف ده مرة واحدة في Supabase ← SQL Editor ← New query ← Run

-- ===== الجداول =====
create table public.user_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  device text
);

create table public.user_data_hist (
  id bigserial primary key,
  user_id uuid not null,
  data jsonb not null,
  device text,
  saved_at timestamptz not null default now()
);
create index user_data_hist_u on public.user_data_hist (user_id, saved_at desc);

create table public.snapshots (
  user_id uuid not null references auth.users(id) on delete cascade,
  day date not null,
  data jsonb not null,
  created_at timestamptz not null default now(),
  primary key (user_id, day)
);

create table public.circles (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  code text not null unique,
  created_by uuid not null default auth.uid(),
  created_at timestamptz not null default now()
);

create table public.circle_members (
  circle_id uuid not null references public.circles(id) on delete cascade,
  user_id uuid not null,
  email text,
  joined_at timestamptz not null default now(),
  primary key (circle_id, user_id)
);
create index circle_members_user on public.circle_members (user_id);

create table public.circle_items (
  circle_id uuid not null references public.circles(id) on delete cascade,
  id text not null,
  author_id uuid not null default auth.uid(),
  author_email text,
  data jsonb not null,
  deleted boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (circle_id, id)
);
create index circle_items_upd on public.circle_items (circle_id, updated_at);

create table public.push_subs (
  endpoint text primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  app text not null check (app in ('zad','waqfa')),
  p256dh text not null,
  auth text not null,
  prefs jsonb not null default '{}',
  info jsonb not null default '{}',
  sent jsonb not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index push_subs_user on public.push_subs (user_id);

-- مفاتيح السيرفر (مش بتتقري من التطبيق خالص)
create table public.app_secrets (
  name text primary key,
  value text not null,
  updated_at timestamptz default now()
);

-- ===== الدوال =====
create or replace function public.user_data_guard() returns trigger language plpgsql set search_path to 'public' as $$
declare b text := new.data->'meta'->>'base';
begin
  if coalesce(auth.role(),'') = 'authenticated' then
    if coalesce((new.data->'meta'->>'cv')::int,0) < 2 then raise exception 'old_client'; end if;
    if tg_op = 'UPDATE' and (b is null or b::timestamptz <> old.updated_at) then raise exception 'stale'; end if;
  end if;
  new.updated_at := now();
  return new;
end $$;

create or replace function public.keep_user_data_hist() returns trigger language plpgsql security definer set search_path to 'public' as $$
begin
  if old.data is distinct from new.data then
    insert into public.user_data_hist(user_id,data,device,saved_at) values (old.user_id, old.data, old.device, coalesce(old.updated_at, now()));
    delete from public.user_data_hist where user_id=old.user_id and id not in (select id from public.user_data_hist where user_id=old.user_id order by saved_at desc limit 80);
  end if;
  return new;
end $$;

create or replace function public.touch_circle_item() returns trigger language plpgsql set search_path to 'public' as $$
begin new.updated_at=now(); return new; end $$;

create or replace function public.is_circle_member(cid uuid) returns boolean language sql stable security definer set search_path to 'public' as $$
  select exists(select 1 from public.circle_members where circle_id=cid and user_id=(select auth.uid()))
$$;

create or replace function public.create_circle(cname text) returns json language plpgsql security definer set search_path to 'public' as $$
declare c public.circles; k text;
begin
  if auth.uid() is null then raise exception 'auth'; end if;
  loop k:=upper(substr(md5(random()::text),1,6)); exit when not exists(select 1 from public.circles where code=k); end loop;
  insert into public.circles(name,code,created_by) values (coalesce(nullif(trim(cname),''),'حلقتنا'),k,auth.uid()) returning * into c;
  insert into public.circle_members(circle_id,user_id,email) values (c.id,auth.uid(),auth.jwt()->>'email');
  return json_build_object('id',c.id,'name',c.name,'code',c.code);
end $$;

create or replace function public.join_circle(ccode text) returns json language plpgsql security definer set search_path to 'public' as $$
declare c public.circles;
begin
  if auth.uid() is null then raise exception 'auth'; end if;
  select * into c from public.circles where code=upper(trim(ccode));
  if c.id is null then return json_build_object('error','not_found'); end if;
  insert into public.circle_members(circle_id,user_id,email) values (c.id,auth.uid(),auth.jwt()->>'email') on conflict do nothing;
  return json_build_object('id',c.id,'name',c.name,'code',c.code);
end $$;

-- ===== التريجرز =====
create trigger user_data_guard before insert or update on public.user_data for each row execute function public.user_data_guard();
create trigger trg_user_data_hist before update on public.user_data for each row execute function public.keep_user_data_hist();
create trigger circle_items_touch before insert or update on public.circle_items for each row execute function public.touch_circle_item();

-- ===== الصلاحيات (كل واحد يشوف بياناته بس) =====
alter table public.user_data enable row level security;
alter table public.user_data_hist enable row level security;
alter table public.snapshots enable row level security;
alter table public.circles enable row level security;
alter table public.circle_members enable row level security;
alter table public.circle_items enable row level security;
alter table public.push_subs enable row level security;
alter table public.app_secrets enable row level security;

create policy "own data select" on public.user_data for select to authenticated using ((select auth.uid()) = user_id);
create policy "own data insert" on public.user_data for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "own data update" on public.user_data for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

create policy "own snap select" on public.snapshots for select to authenticated using ((select auth.uid()) = user_id);
create policy "own snap insert" on public.snapshots for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "own snap update" on public.snapshots for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

create policy circles_read on public.circles for select to authenticated using (public.is_circle_member(id));
create policy members_read on public.circle_members for select to authenticated using (public.is_circle_member(circle_id));
create policy members_owner_remove on public.circle_members for delete to authenticated using (exists (select 1 from public.circles c where c.id = circle_members.circle_id and c.created_by = (select auth.uid())));
create policy items_read on public.circle_items for select to authenticated using (public.is_circle_member(circle_id));
create policy items_add on public.circle_items for insert to authenticated with check (public.is_circle_member(circle_id));
create policy items_edit on public.circle_items for update to authenticated using (public.is_circle_member(circle_id)) with check (public.is_circle_member(circle_id));

create policy push_own_sel on public.push_subs for select to authenticated using (user_id = (select auth.uid()));
create policy push_own_ins on public.push_subs for insert to authenticated with check (user_id = (select auth.uid()));
create policy push_own_upd on public.push_subs for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy push_own_del on public.push_subs for delete to authenticated using (user_id = (select auth.uid()));
-- user_data_hist و app_secrets: من غير أي policy عن قصد، يعني التطبيق ما يقدرش يقراهم.

-- ===== المفاتيح =====
-- غيّر القيم اللي بين <> قبل ما تشغّل (الخطوات في README.md)
insert into public.app_secrets(name,value) values
  ('AI_GATEWAY_API_KEY','<مفتاح Vercel AI Gateway>'),
  ('VAPID_PUBLIC','<VAPID public key>'),
  ('VAPID_PRIVATE','<VAPID private key>'),
  ('CRON_KEY','<أي كلمة سر طويلة عشوائية>');

-- ===== الإشعارات كل ١٠ دقايق =====
-- فعّل الأول pg_cron و pg_net من Database ← Extensions، وبعدين شغّل ده بعد ما تغيّر <PROJECT_REF>
select cron.schedule('push-every-10m','*/10 * * * *', $$
  select net.http_post(
    url := 'https://<PROJECT_REF>.supabase.co/functions/v1/push',
    headers := jsonb_build_object('Content-Type','application/json','x-cron',(select value from public.app_secrets where name='CRON_KEY')),
    body := '{}'::jsonb,
    timeout_milliseconds := 60000)
$$);

-- ===== المهام الشخصية (يناير 2027): الجداول والدوال في الترحيلتين personal_tasks وtask_reminders =====
-- جدولة التذكير: كل دقيقة إن حان موعد مهمة، وكل عشر دقائق للتكرار
-- select cron.schedule('tasks-every-minute','* * * * *', ... body {"tasks":1} ... where extract(minute from now())::int % 10 = 5 or public.tasks_due_now());
-- setup/functions/task وsetup/functions/push يُرفع معهما tk.js من جذر المشروع.
