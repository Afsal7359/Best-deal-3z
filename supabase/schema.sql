-- ============================================================
-- BEST DEAL — Supabase schema
-- Run this in: Supabase Dashboard -> SQL Editor -> New query -> Run
-- ============================================================

-- Extensions
create extension if not exists "pgcrypto";

-- ------------------------------------------------------------
-- PRODUCTS
-- ------------------------------------------------------------
create table if not exists public.products (
  id               uuid primary key default gen_random_uuid(),
  title            text not null,
  slug             text not null unique,
  description      text default '',
  features         text[] default '{}',          -- bullet points on product page
  price            integer not null,             -- selling price in rupees (integer paise-free)
  compare_at_price integer,                       -- struck-through original price
  images           text[] default '{}',          -- array of image URLs
  stock            integer not null default 100,
  featured         boolean not null default false,
  active           boolean not null default true,
  rating           numeric default 4.8,
  reviews_count    integer default 0,
  created_at       timestamptz not null default now()
);

create index if not exists products_slug_idx on public.products (slug);
create index if not exists products_featured_idx on public.products (featured) where active;

-- ------------------------------------------------------------
-- ORDERS
-- ------------------------------------------------------------
create table if not exists public.orders (
  id              uuid primary key default gen_random_uuid(),
  order_number    text not null unique default ('DS-' || upper(substr(replace(gen_random_uuid()::text,'-',''),1,8))),
  customer_name   text not null,
  email           text,
  phone           text not null,
  address         text not null,
  city            text not null,
  pincode         text not null,
  items           jsonb not null,                -- [{id,title,price,qty,image}]
  subtotal        integer not null,
  shipping        integer not null default 0,
  total           integer not null,
  payment_method  text not null default 'COD',   -- COD | PREPAID
  status          text not null default 'pending', -- pending|confirmed|shipped|delivered|cancelled
  created_at      timestamptz not null default now()
);

create index if not exists orders_number_idx on public.orders (order_number);
create index if not exists orders_status_idx on public.orders (status);

-- ------------------------------------------------------------
-- HEARTBEAT (used by the keep-alive cron so the project never idles)
-- ------------------------------------------------------------
create table if not exists public.heartbeat (
  id         integer primary key default 1,
  pinged_at  timestamptz not null default now(),
  constraint single_row check (id = 1)
);
insert into public.heartbeat (id) values (1) on conflict (id) do nothing;

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================
alter table public.products  enable row level security;
alter table public.orders    enable row level security;
alter table public.heartbeat enable row level security;

-- Public can READ active products (storefront)
drop policy if exists "public read products" on public.products;
create policy "public read products"
  on public.products for select
  using (active = true);

-- Anyone can CREATE an order (checkout). They cannot read others' orders.
drop policy if exists "anyone create order" on public.orders;
create policy "anyone create order"
  on public.orders for insert
  with check (true);

-- Order tracking by order_number is handled server-side with the service role,
-- so no public SELECT policy is granted on orders (keeps customer data private).

-- Admin writes (products + order management) and all heartbeat access go through
-- the SERVICE ROLE key on the server, which bypasses RLS. No client policies needed.

-- ============================================================
-- SEED DATA (the four products from the storefront)
-- ============================================================
insert into public.products (title, slug, description, features, price, compare_at_price, images, featured, rating, reviews_count)
values
(
  'RC Plane, 2.4 GHz Remote Controlled Aeroplane Jet Fighter Quadcopter Aircraft',
  'rc-plane-2-4-ghz-remote-controlled-aeroplane-jet-fighter-quadcopter-aircraft',
  'A beginner-friendly remote control jet that flies smooth and fast. Stable in the air, quick to charge, and built to take a few crash landings.',
  array['Smooth High-Speed Flying Fun','Easy Remote Control Action','Realistic Fighter Jet Design','Stable Flight For Beginners','Fast Charging, Longer Playtime'],
  1499, 2499,
  array['https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&q=80'],
  true, 4.8, 10342
),
(
  'AK47 with RGB Suppressor and Smoke',
  'ak47-with-rgb-suppressor-and-smoke',
  'Gel-blaster style toy with RGB lighting and smoke effect suppressor. Great for outdoor play.',
  array['RGB Light Suppressor','Smoke Effect Barrel','Auto + Semi Fire Modes','Rechargeable Battery','Comes With Gel Beads'],
  1499, 2499,
  array['https://images.unsplash.com/photo-1595590424283-b8f17842773f?w=800&q=80'],
  true, 4.7, 8120
),
(
  'E88 Pro Foldable 4K Camera Drone',
  'e88-pro-foldable-4k-camera-drone',
  'Foldable drone with dual camera, optical flow hovering and trajectory flight. Folds down to pocket size.',
  array['Dual 4K Camera','Optical Flow Hovering','One-Key Takeoff & Landing','Foldable, Pocket-Sized','App Controlled'],
  1799, 2399,
  array['https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&q=80'],
  true, 4.6, 5310
),
(
  'Y-Series RC Drone with 360 Flip & LED Lights',
  'y-series-rc-drone-with-360-flip-and-led-lights',
  'Triangle-frame stunt drone with 360-degree flips and bright LED night lighting.',
  array['360 Degree Flips','RGB LED Night Lights','Headless Mode','Altitude Hold','One-Key Return'],
  1699, 2299,
  array['https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=800&q=80'],
  true, 4.5, 4012
)
on conflict (slug) do nothing;
