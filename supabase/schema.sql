-- PAVI · products schema
-- Run this once in the Supabase dashboard → SQL Editor (paste & Run).
-- Safe to re-run: it drops/recreates the policy but keeps your data.

-- 1. Products table -----------------------------------------------------------
create table if not exists public.products (
  id          text primary key,              -- slug, e.g. 'aria-hoops'
  name        text not null,
  price       integer not null,              -- whole rupees, e.g. 599
  rating      numeric(2,1),                  -- e.g. 4.9  (leave null until real)
  reviews     integer not null default 0,
  badge       text,                          -- e.g. 'Bestseller' (or null)
  badge_style text,                          -- 'gold' | 'rose' (or null)
  icon        text,                          -- SVG key fallback: hoop/pendant/ring/chain/stud/bracelet
  image_url   text,                          -- (legacy) single photo URL; prefer `images`
  images      text[] not null default '{}',  -- gallery: one or more photo URLs (first = main)
  tier        text,                          -- Starter / Everyday / Statement
  category    text,                          -- Hoops / Pendants / Rings / Chains / Studs / Bracelets
  blurb       text,
  description text,
  details     text[] not null default '{}',  -- bullet points
  sort_order  integer not null default 0,    -- lower = shown first
  in_stock    boolean not null default true,
  created_at  timestamptz not null default now()
);

-- 2. Row Level Security -------------------------------------------------------
-- Public visitors may ONLY read. Inserts/updates/deletes happen in the
-- Supabase dashboard (service role), which bypasses RLS. So the anon key
-- shipped in the website can never modify data.
alter table public.products enable row level security;

drop policy if exists "Public can read products" on public.products;
create policy "Public can read products"
  on public.products
  for select
  to anon, authenticated
  using (true);

-- 3. Storage bucket for product photos (public read) --------------------------
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;
