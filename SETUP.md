# DROP STORE — Supabase Setup (step by step)

Follow these in order. Takes about 10 minutes. Everything is free-tier.

---

## Step 1 — Create a Supabase project

1. Go to **https://supabase.com** and sign in (GitHub login is fine).
2. Click **New project**.
3. Fill in:
   - **Name**: `dropstore` (anything you like)
   - **Database Password**: click *Generate*, then **save it somewhere** (you won't need it for this app, but Supabase wants one).
   - **Region**: pick the one closest to you (e.g. *South Asia (Mumbai)* for India).
4. Click **Create new project** and wait ~2 minutes while it provisions.

---

## Step 2 — Copy your API keys

1. In the project, open **Project Settings** (gear icon, bottom-left) → **API**.
2. Copy these three values — you'll paste them into `.env.local` in Step 4:

   | Supabase label                  | Goes into env var                  |
   |---------------------------------|------------------------------------|
   | **Project URL**                 | `NEXT_PUBLIC_SUPABASE_URL`          |
   | **Project API keys → `anon` `public`** | `NEXT_PUBLIC_SUPABASE_ANON_KEY` |
   | **Project API keys → `service_role`** | `SUPABASE_SERVICE_ROLE_KEY`    |

   > ⚠️ The **`service_role`** key bypasses all security. Keep it secret — it only ever lives in `.env.local` and server code, never in the browser.

---

## Step 3 — Create the tables + load demo data

1. In the left sidebar open **SQL Editor** → **New query**.
2. Open the file [`supabase/schema.sql`](./supabase/schema.sql) from this project, copy **all** of it, paste into the editor, and click **Run** (or `Ctrl/Cmd + Enter`).
   - This creates the `products`, `orders`, and `heartbeat` tables, turns on row-level security, and seeds 4 starter products.
3. Open a **New query** again, copy **all** of [`supabase/seed.sql`](./supabase/seed.sql), paste, and **Run**.
   - This loads the full demo catalog (**12 products**) and **8 demo orders** so the admin dashboard shows real revenue and order statuses.
   - Both files are safe to re-run — duplicates are skipped automatically.
4. Open a **New query** once more, copy **all** of [`supabase/settings.sql`](./supabase/settings.sql), paste, and **Run**.
   - This creates the `settings` table that powers **Admin → Site settings** (logo, colors, banner, contact, WhatsApp, socials). Without it, the storefront still works on built-in defaults, but the *Save* button on the settings page will error.
5. Verify: open **Table Editor** in the sidebar. You should see `products`, `orders`, `heartbeat`, and `settings`.

---

## Step 4 — Fill in `.env.local`

A `.env.local` file already exists in the project root (I created it from the template). Open it and replace the placeholders with your real values from Step 2:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT-REF.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...your-anon-key...
SUPABASE_SERVICE_ROLE_KEY=eyJ...your-service-role-key...

# any long random string — protects the keep-alive endpoint
KEEP_ALIVE_SECRET=some-long-random-string-1234567890

# the email you'll log into /admin with (set this in Step 5)
ADMIN_EMAILS=offbeattechnet@gmail.com
```

Save the file. The dev server auto-reloads env changes.

---

## Step 5 — Create your admin login

1. In Supabase, sidebar → **Authentication** → **Users** → **Add user** → **Create new user**.
2. Enter:
   - **Email**: the same address you put in `ADMIN_EMAILS` (e.g. `offbeattechnet@gmail.com`)
   - **Password**: choose one you'll remember
   - Tick **Auto Confirm User** so you can log in immediately.
3. Click **Create user**.

> `ADMIN_EMAILS` is a comma-separated allowlist of who may enter `/admin`. Leave it **blank** to let *any* logged-in Supabase user in (not recommended for production).

---

## Step 6 — Run it

```bash
npm run dev
```

Then open:

| URL                                   | What you should see                          |
|---------------------------------------|----------------------------------------------|
| http://localhost:3000                 | Storefront with the featured products        |
| http://localhost:3000/products        | Full 12-product catalog                       |
| http://localhost:3000/admin           | Redirects to login                            |
| http://localhost:3000/admin/login     | Sign in with the user from Step 5             |
| http://localhost:3000/admin           | Dashboard: revenue, orders, products counts   |
| http://localhost:3000/track           | Track a demo order, e.g. `DS-DEMO001`         |

If you change `.env.local`, **stop and restart** `npm run dev` to be safe (Next.js sometimes caches server env on first boot).

---

## Troubleshooting

- **Home page says "No products yet"** → the keys in `.env.local` are still placeholders, or `schema.sql`/`seed.sql` weren't run. Re-check Steps 2–4.
- **Admin login fails** → the email/password doesn't match the Supabase user, or the email isn't in `ADMIN_EMAILS`. Make sure **Auto Confirm User** was ticked in Step 5.
- **`Invalid API key` in the terminal** → you swapped the anon and service_role keys, or copied an extra space. Re-copy from **Settings → API**.
- **Products show but admin actions fail** → `SUPABASE_SERVICE_ROLE_KEY` is missing or wrong; admin writes use the service role.

---

## What the demo data gives you

- **12 products** — drones, RC cars/planes, robot toys, STEM kits — mix of featured and non-featured, varied stock and ratings.
- **8 orders** spanning every status (`pending`, `confirmed`, `shipped`, `delivered`, `cancelled`) so the dashboard's **Revenue** and **Pending** tiles are populated and `/admin/orders` has rows to manage.
- Trackable order numbers `DS-DEMO001` … `DS-DEMO008` for testing the `/track` page.
