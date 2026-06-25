# DROP STORE — Next.js + Supabase e-commerce

A complete, production-ready storefront with a cash-on-delivery checkout, order
tracking, and a password-protected admin panel. Built on **Next.js 14 (App
Router)**, **Supabase** (Postgres + Auth), and **Tailwind CSS**.

Includes a **Supabase keep-alive** so a free-tier project never pauses from
inactivity (see the section below — that's the part you asked about).

---

## What's inside

```
Storefront        /                home + featured collection
                  /products        catalog
                  /products/[slug] product detail (gallery, buy box, countdown, timeline)
                  /cart            cart
                  /checkout        COD checkout
                  /order/[number]  order confirmation
                  /track           track an order by number
                  /contact /about  info pages

Admin             /admin/login     email + password sign in
                  /admin           dashboard (revenue, orders, products)
                  /admin/products  add / edit / delete products
                  /admin/orders    view orders + change status

API               /api/orders        creates orders (re-prices server-side)
                  /api/admin/products  product CRUD (auth-guarded)
                  /api/admin/orders    status updates (auth-guarded)
                  /api/keep-alive      pings the DB so Supabase stays awake
```

---

## 1. Setup

```bash
npm install
cp .env.example .env.local   # then fill in the values
```

## 2. Create the Supabase project

1. Go to https://supabase.com → **New project**.
2. In **Project Settings → API**, copy:
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon` `public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY` *(server only — keep secret)*
3. Open **SQL Editor → New query**, paste the contents of
   [`supabase/schema.sql`](./supabase/schema.sql), and **Run**. This creates the
   `products`, `orders`, and `heartbeat` tables, sets up row-level security, and
   seeds the four demo products.

## 3. Create your admin user

In Supabase → **Authentication → Users → Add user**, create an email + password.
Then put that email in `.env.local`:

```
ADMIN_EMAILS=you@example.com
```

(Leave `ADMIN_EMAILS` blank to let *any* logged-in Supabase user into the admin.)

## 4. Run it

```bash
npm run dev
# http://localhost:3000          storefront
# http://localhost:3000/admin    admin (redirects to login)
```

---

## Keeping Supabase awake (the auto-pause problem)

Supabase **free-tier projects pause after ~7 days with no activity**, and a
paused project means your store goes down until someone manually resumes it. The
fix is to touch the database at least once a week — this project does it **daily**
in two independent ways. Use either one (or both for redundancy).

There's a tiny `heartbeat` table with a single row. "Pinging" = updating that
row's timestamp. That counts as real database activity, so the project stays
active.

### Option A — GitHub Actions (recommended, most reliable)

Works even if you haven't deployed the app yet, because it talks to Supabase
directly. The workflow is already at
[`.github/workflows/keep-alive.yml`](./.github/workflows/keep-alive.yml).

1. Push this repo to GitHub.
2. In the repo: **Settings → Secrets and variables → Actions → New repository
   secret**, add:
   - `SUPABASE_URL` = your project URL
   - `SUPABASE_SERVICE_ROLE_KEY` = your service-role key
3. It runs automatically every day at 06:00 UTC. You can also trigger it manually
   from the **Actions** tab (“Run workflow”) to test.

> Note: GitHub may disable scheduled workflows in a repo with no pushes for 60
> days. If your repo is quiet, just commit occasionally, or use Option B.

### Option B — Vercel Cron

If you deploy to Vercel, [`vercel.json`](./vercel.json) already declares a daily
cron that calls `/api/keep-alive`. To secure it:

1. Set `KEEP_ALIVE_SECRET` (a long random string) in Vercel's env vars.
2. Set Vercel's built-in `CRON_SECRET` to the **same** value — Vercel sends it as
   `Authorization: Bearer <CRON_SECRET>` on cron calls, which the route checks.

### Option C — Any external uptime monitor

Point a free monitor (cron-job.org, UptimeRobot, etc.) at:

```
https://your-site.com/api/keep-alive?token=YOUR_KEEP_ALIVE_SECRET
```

once a day. Same effect.

You can confirm it's working by checking `heartbeat.pinged_at` in the Supabase
table editor — the timestamp should update each day.

---

## Deploying

Deploy to **Vercel** (easiest for Next.js):

1. Push to GitHub, import the repo in Vercel.
2. Add all the env vars from `.env.example` in the Vercel project settings.
3. Deploy. The keep-alive cron in `vercel.json` activates automatically.

---

## Adding online payments (optional)

Checkout ships with **Cash on Delivery** working end to end. To add prepaid
UPI/card payments with **Razorpay** (standard in India):

1. `npm install razorpay`
2. Create an `/api/payment/create-order` route that creates a Razorpay order with
   your key/secret, returns the `order_id`.
3. On checkout, load the Razorpay checkout script, open it with that `order_id`,
   and on success call `/api/orders` to persist the order with
   `payment_method: "PREPAID"`.
4. Verify the payment signature server-side before marking the order paid.

The “Pay online” option on the checkout page is already wired as a disabled
placeholder for exactly this.

---

## Security notes

- The **service-role key** is only ever used in server code
  (`src/lib/supabase-admin.ts`, API routes, queries). Never import it into a
  `"use client"` file.
- Order prices are recalculated from the database on the server at checkout, so a
  tampered client can't change what they pay.
- Customer order data has **no public read policy**; tracking lookups happen
  server-side via the service role and require the exact order number.
