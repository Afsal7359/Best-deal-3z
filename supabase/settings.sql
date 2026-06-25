-- ============================================================
-- BEST DEAL — SITE SETTINGS
-- Run this in: Supabase Dashboard -> SQL Editor -> New query -> Run
-- Run it AFTER schema.sql. Safe to re-run.
-- Stores all editable site content (logo, colors, banner, contact,
-- socials, WhatsApp) as a single JSON row that the admin panel edits.
-- ============================================================

create table if not exists public.settings (
  id         integer primary key default 1,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  constraint settings_single_row check (id = 1)
);

-- Ensure the single row exists. Defaults are filled in by the app, so an
-- empty object is fine here — the storefront merges in sensible fallbacks.
insert into public.settings (id, data) values (1, '{}'::jsonb)
  on conflict (id) do nothing;

-- RLS: allow anyone to READ settings (storefront needs the logo/colors/etc).
-- Writes happen server-side via the service role, which bypasses RLS.
alter table public.settings enable row level security;

drop policy if exists "public read settings" on public.settings;
create policy "public read settings"
  on public.settings for select
  using (true);
