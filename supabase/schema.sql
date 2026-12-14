-- =====================================================================
-- COLD MAKE : Supabase schema
-- Supabase Dashboard -> SQL Editor -> New query -> poora paste karke RUN.
-- Dobara run karna safe hai (idempotent).
-- =====================================================================

-- ---------- 1. Admin allow-list -------------------------------------
-- Sirf is table ke emails admin panel me edit kar sakte hain.
create table if not exists public.admin_emails (
  email text primary key
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_emails a
    where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

-- ---------- 2. updated_at trigger -----------------------------------
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------- 3. Content tables ---------------------------------------
create table if not exists public.site_settings (
  key         text primary key,
  value       jsonb not null default '{}'::jsonb,
  updated_at  timestamptz not null default now()
);

create table if not exists public.services (
  id               uuid primary key default gen_random_uuid(),
  slug             text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title            text not null,
  short            text not null default '',
  icon             text not null default 'Snowflake',
  image            text not null default '',
  meta_title       text not null default '',
  meta_description text not null default '',
  intro            jsonb not null default '[]'::jsonb,
  offerings        jsonb not null default '[]'::jsonb,
  applications     jsonb not null default '[]'::jsonb,
  planning         jsonb not null default '[]'::jsonb,
  benefits         jsonb not null default '[]'::jsonb,
  faqs             jsonb not null default '[]'::jsonb,
  sort_order       int  not null default 0,
  is_published     boolean not null default true,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

create table if not exists public.industries (
  id               uuid primary key default gen_random_uuid(),
  slug             text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name             text not null,
  title            text not null default '',
  short            text not null default '',
  icon             text not null default 'Factory',
  intro            jsonb not null default '[]'::jsonb,
  needs            jsonb not null default '[]'::jsonb,
  solutions        jsonb not null default '[]'::jsonb,   -- related service slugs
  meta_title       text not null default '',
  meta_description text not null default '',
  temperature      text not null default '',
  planning         text not null default '',
  faqs             jsonb not null default '[]'::jsonb,
  sort_order       int  not null default 0,
  is_published     boolean not null default true,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

create table if not exists public.projects (
  id           uuid primary key default gen_random_uuid(),
  title        text not null,
  category     text not null default 'General',
  image        text not null default '',
  span         text not null default '',
  sort_order   int  not null default 0,
  is_published boolean not null default true,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create table if not exists public.gallery_images (
  id           uuid primary key default gen_random_uuid(),
  src          text not null,
  alt          text not null default '',
  aspect       text not null default 'aspect-[4/3]',
  sort_order   int  not null default 0,
  is_published boolean not null default true,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create table if not exists public.faqs (
  id           uuid primary key default gen_random_uuid(),
  q            text not null,
  a            text not null,
  sort_order   int  not null default 0,
  is_published boolean not null default true,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create table if not exists public.testimonials (
  id           uuid primary key default gen_random_uuid(),
  name         text not null,
  role         text not null default '',
  text         text not null,
  photo        text not null default '',
  is_sample    boolean not null default false,
  sort_order   int  not null default 0,
  is_published boolean not null default true,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create table if not exists public.enquiries (
  id          uuid primary key default gen_random_uuid(),
  name        text not null check (char_length(name) between 2 and 120),
  phone       text not null check (char_length(phone) between 6 and 30),
  email       text not null check (char_length(email) between 5 and 200),
  company     text not null default '' check (char_length(company) <= 200),
  service     text not null default '' check (char_length(service) <= 200),
  message     text not null check (char_length(message) between 5 and 3000),
  source      text not null default 'website' check (char_length(source) <= 40),
  status      text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  admin_note  text not null default '' check (char_length(admin_note) <= 3000),
  created_at  timestamptz not null default now()
);

create index if not exists enquiries_created_idx on public.enquiries (created_at desc);

-- updated_at triggers
do $$
declare t text;
begin
  foreach t in array array['site_settings','services','industries','projects','gallery_images','faqs','testimonials']
  loop
    execute format('drop trigger if exists trg_touch on public.%I', t);
    execute format('create trigger trg_touch before update on public.%I for each row execute function public.touch_updated_at()', t);
  end loop;
end $$;

-- ---------- 4. Row Level Security -----------------------------------
alter table public.admin_emails   enable row level security;
alter table public.site_settings  enable row level security;
alter table public.services       enable row level security;
alter table public.industries     enable row level security;
alter table public.projects       enable row level security;
alter table public.gallery_images enable row level security;
alter table public.faqs           enable row level security;
alter table public.testimonials   enable row level security;
alter table public.enquiries      enable row level security;

-- admin_emails: sirf admin padh sakta hai (edit SQL Editor se hota hai)
drop policy if exists "admin read admin_emails" on public.admin_emails;
create policy "admin read admin_emails" on public.admin_emails
  for select to authenticated using (public.is_admin());

-- site_settings: sab padh sakte hain, sirf admin likh sakta hai
drop policy if exists "public read site_settings" on public.site_settings;
create policy "public read site_settings" on public.site_settings
  for select to anon, authenticated using (true);
drop policy if exists "admin write site_settings" on public.site_settings;
create policy "admin write site_settings" on public.site_settings
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Content tables: public ko sirf published rows, admin ko sab kuch
do $$
declare t text;
begin
  foreach t in array array['services','industries','projects','gallery_images','faqs','testimonials']
  loop
    execute format('drop policy if exists "public read published" on public.%I', t);
    execute format('create policy "public read published" on public.%I for select to anon, authenticated using (is_published or public.is_admin())', t);
    execute format('drop policy if exists "admin write" on public.%I', t);
    execute format('create policy "admin write" on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

-- enquiries: koi bhi visitor naya enquiry bhej sakta hai (padh/edit nahi), admin sab kar sakta hai
drop policy if exists "anyone can submit enquiry" on public.enquiries;
create policy "anyone can submit enquiry" on public.enquiries
  for insert to anon, authenticated
  with check (status = 'new' and admin_note = '');
drop policy if exists "admin manage enquiries" on public.enquiries;
create policy "admin manage enquiries" on public.enquiries
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ---------- 5. Storage bucket for images ----------------------------
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do update set public = true;

drop policy if exists "admin list media" on storage.objects;
create policy "admin list media" on storage.objects
  for select to authenticated using (bucket_id = 'media' and public.is_admin());
drop policy if exists "admin upload media" on storage.objects;
create policy "admin upload media" on storage.objects
  for insert to authenticated with check (bucket_id = 'media' and public.is_admin());
drop policy if exists "admin update media" on storage.objects;
create policy "admin update media" on storage.objects
  for update to authenticated using (bucket_id = 'media' and public.is_admin());
drop policy if exists "admin delete media" on storage.objects;
create policy "admin delete media" on storage.objects
  for delete to authenticated using (bucket_id = 'media' and public.is_admin());

-- ---------- 6. Aapko admin banana ------------------------------------
-- Neeche wali line me apna email likho (wahi jo Authentication -> Users me banaoge)
-- aur alag se RUN karo:
--
--   insert into public.admin_emails (email) values ('your-email@example.com')
--   on conflict do nothing;
