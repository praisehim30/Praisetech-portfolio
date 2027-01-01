-- Praisetech Portfolio — Data API grants fix
-- Run this once in Supabase Dashboard -> SQL Editor.
-- Since late 2026 Supabase no longer exposes new public tables to the
-- Data API automatically; explicit grants are required. Row Level
-- Security policies from schema.sql still decide which rows each role
-- can see or change.

-- Public visitors (anon): read published content, submit orders only.
grant select on public.projects, public.posts, public.packages,
  public.services, public.tools, public.testimonials, public.settings
  to anon;
grant insert on public.orders to anon;

-- Owner (authenticated, sign-ups stay OFF): manage everything.
grant select, insert, update, delete on public.projects, public.posts,
  public.packages, public.services, public.tools, public.testimonials,
  public.orders, public.settings
  to authenticated;
