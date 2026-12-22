-- Run this in Supabase Dashboard -> SQL Editor -> New Query
-- Creates a secure table for A.L.X. Digital portfolio client inquiries

create table if not exists public.inquiries (
  id text primary key,
  name text not null,
  email text not null,
  business text default '',
  budget text default '',
  message text default '',
  created_at timestamptz not null default now()
);

alter table public.inquiries enable row level security;

grant usage on schema public to service_role;
grant all on table public.inquiries to service_role;
