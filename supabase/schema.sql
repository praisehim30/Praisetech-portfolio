-- Praisetech Portfolio — Supabase schema
-- Run this whole file in Supabase Dashboard → SQL Editor, then run
-- seed-demo.sql to load the starting projects, pricing, services and blog.
--
-- Security model:
--   * Anyone (anon) can READ published projects/posts/testimonials, all
--     packages/services/tools, and site settings.
--   * Anyone can INSERT an order enquiry, but cannot read orders back —
--     customer names, phones and messages stay private.
--   * Only a signed-in (authenticated) user can manage content and read
--     orders. That means: create ONLY your own owner account in
--     Authentication → Users, and turn OFF public sign-ups
--     (Authentication → Providers → Email → "Allow new users to sign up"
--     = off), because any authenticated user is treated as the owner.

create table if not exists public.projects (
  id text primary key,
  title text not null,
  category text not null check (category in ('Websites','Data Analysis','Graphic Design')),
  summary text not null default '',
  description text not null default '',
  tags text not null default '',
  status text not null default 'Demo' check (status in ('Live','Demo')),
  link_url text not null default '',
  image_url text not null default '',
  accent text not null default '#123d2c',
  featured boolean not null default false,
  published boolean not null default true,
  sort_order int not null default 99
);

create table if not exists public.posts (
  id text primary key,
  slug text not null unique,
  title text not null,
  excerpt text not null default '',
  body text not null default '',
  category text not null default 'Business',
  cover_url text not null default '',
  accent text not null default '#123d2c',
  status text not null default 'draft' check (status in ('published','draft')),
  published_at date not null default current_date
);

create table if not exists public.packages (
  id text primary key,
  name text not null,
  service text not null,
  price_from bigint not null default 0,
  period text not null default 'one-time',
  blurb text not null default '',
  features text not null default '',
  highlighted boolean not null default false,
  sort_order int not null default 99
);

create table if not exists public.services (
  id text primary key,
  title text not null,
  summary text not null default '',
  items text not null default '',
  icon text not null default 'WEB',
  sort_order int not null default 99
);

create table if not exists public.tools (
  id text primary key,
  name text not null,
  level int not null default 70 check (level between 0 and 100),
  sort_order int not null default 99
);

create table if not exists public.testimonials (
  id text primary key,
  name text not null,
  role text not null default '',
  quote text not null,
  published boolean not null default false
);

create table if not exists public.orders (
  id text primary key,
  reference text not null,
  name text not null,
  phone text not null,
  email text not null default '',
  service text not null default 'Website Design',
  package_name text not null default '',
  budget text not null default '',
  timeline text not null default '',
  message text not null,
  status text not null default 'new' check (status in ('new','handled')),
  created_at timestamptz not null default now()
);

create table if not exists public.settings (
  id int primary key check (id = 1),
  name text not null default 'Praisetech',
  role text not null default 'Website Designer & Developer',
  headline text not null default '',
  intro text not null default '',
  photo_url text not null default '/praisetech.jpg',
  phone text not null default '',
  whatsapp text not null default '',
  email text not null default '',
  location text not null default 'Nigeria',
  linkedin text not null default '',
  github text not null default '',
  tiktok text not null default '',
  substack text not null default ''
);

alter table public.projects enable row level security;
alter table public.posts enable row level security;
alter table public.packages enable row level security;
alter table public.services enable row level security;
alter table public.tools enable row level security;
alter table public.testimonials enable row level security;
alter table public.orders enable row level security;
alter table public.settings enable row level security;

-- Public reads
drop policy if exists "public read published projects" on public.projects;
create policy "public read published projects" on public.projects
  for select to anon using (published = true);

drop policy if exists "public read published posts" on public.posts;
create policy "public read published posts" on public.posts
  for select to anon using (status = 'published');

drop policy if exists "public read packages" on public.packages;
create policy "public read packages" on public.packages
  for select to anon using (true);

drop policy if exists "public read services" on public.services;
create policy "public read services" on public.services
  for select to anon using (true);

drop policy if exists "public read tools" on public.tools;
create policy "public read tools" on public.tools
  for select to anon using (true);

drop policy if exists "public read published testimonials" on public.testimonials;
create policy "public read published testimonials" on public.testimonials
  for select to anon using (published = true);

drop policy if exists "public read settings" on public.settings;
create policy "public read settings" on public.settings
  for select to anon using (true);

-- Public order submission (insert only — orders are never publicly readable)
drop policy if exists "public submit orders" on public.orders;
create policy "public submit orders" on public.orders
  for insert to anon with check (status = 'new');

-- Owner (any authenticated user — keep sign-ups OFF, see header note)
do $$
declare t text;
begin
  foreach t in array array['projects','posts','packages','services','tools','testimonials','orders','settings']
  loop
    execute format('drop policy if exists "owner manages %I" on public.%I', t, t);
    execute format(
      'create policy "owner manages %I" on public.%I for all to authenticated using (true) with check (true)',
      t, t);
  end loop;
end $$;

-- Data API grants (required since Supabase stopped exposing new public
-- tables automatically in late 2026; RLS policies above still apply).
grant select on public.projects, public.posts, public.packages,
  public.services, public.tools, public.testimonials, public.settings
  to anon;
grant insert on public.orders to anon;
grant select, insert, update, delete on public.projects, public.posts,
  public.packages, public.services, public.tools, public.testimonials,
  public.orders, public.settings
  to authenticated;
