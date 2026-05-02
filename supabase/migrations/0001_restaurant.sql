-- Pixel Crew Labs · Restaurant playbook · v1
-- Run this in your Supabase SQL Editor as a one-time setup.

create extension if not exists "uuid-ossp";

create table if not exists public.site_content (
  key text primary key,
  value text,
  updated_at timestamptz not null default now()
);

create table if not exists public.menu_categories (
  id uuid primary key default uuid_generate_v4(),
  name_en text not null,
  name_es text,
  sort_order integer not null default 0,
  visible boolean not null default true
);

create table if not exists public.menu_items (
  id uuid primary key default uuid_generate_v4(),
  category_id uuid references public.menu_categories(id) on delete set null,
  name_en text not null,
  name_es text,
  description_en text,
  description_es text,
  price_cents integer not null default 0,
  image_url text,
  dietary_tags text[],
  visible boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.reservations (
  id uuid primary key default uuid_generate_v4(),
  diner_name text not null,
  diner_email text,
  diner_phone text,
  party_size integer not null,
  reservation_date date not null,
  reservation_time time not null,
  notes text,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

create index if not exists reservations_date_idx on public.reservations(reservation_date);

-- Hours: regular weekly schedule + dated overrides for holidays.
create table if not exists public.hours (
  id uuid primary key default uuid_generate_v4(),
  day_of_week smallint,
  override_date date,
  open_time time,
  close_time time,
  is_closed boolean not null default false,
  notes text
);

insert into storage.buckets (id, name, public)
values ('menu-photos', 'menu-photos', true)
on conflict (id) do nothing;

-- RLS: public can read; only service-role writes (handled by the portal)
alter table public.site_content enable row level security;
alter table public.menu_categories enable row level security;
alter table public.menu_items enable row level security;
alter table public.hours enable row level security;
alter table public.reservations enable row level security;

drop policy if exists "public read site_content" on public.site_content;
create policy "public read site_content" on public.site_content for select using (true);

drop policy if exists "public read categories" on public.menu_categories;
create policy "public read categories" on public.menu_categories for select using (visible);

drop policy if exists "public read items" on public.menu_items;
create policy "public read items" on public.menu_items for select using (visible);

drop policy if exists "public read hours" on public.hours;
create policy "public read hours" on public.hours for select using (true);

drop policy if exists "public insert reservations" on public.reservations;
create policy "public insert reservations" on public.reservations for insert with check (true);
