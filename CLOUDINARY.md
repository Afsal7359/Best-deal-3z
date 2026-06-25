# Image uploads with Cloudinary

The admin panel can upload images directly to **Cloudinary** (a free image host)
and store the resulting URLs in your database — for product photos, the logo, and
the homepage banner background. Setup takes ~3 minutes.

## 1. Create a free Cloudinary account

Go to **https://cloudinary.com** → sign up. After login, your **Cloud name** is
shown on the dashboard (e.g. `dxxxxxx`).

## 2. Create an UNSIGNED upload preset

Uploads happen straight from the browser, so they use an *unsigned* preset (no
secret key is exposed).

1. In Cloudinary, go to **Settings (gear) → Upload → Upload presets**.
2. Click **Add upload preset**.
3. Set **Signing Mode** to **Unsigned**.
4. (Optional) Set a **folder** like `dropstore` to keep uploads tidy.
5. **Save**, and copy the **preset name** (e.g. `dropstore_unsigned`).

## 3. Put both values in `.env.local`

```bash
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your-cloud-name
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=your-unsigned-preset
```

These are **public** values (the `NEXT_PUBLIC_` prefix means they ship to the
browser) — that's expected and safe for unsigned uploads.

## 4. Restart the dev server

```bash
npm run dev
```

## Where the upload buttons appear

- **Admin → Products → Add/Edit** → *Product images* (upload multiple)
- **Admin → Site settings → Brand & logo** → *Logo image*
- **Admin → Site settings → Homepage banner** → *Banner background image*

Each uploader also has a plain text box, so you can still paste any image URL
instead of uploading.

> If Cloudinary isn't configured, the upload buttons show a hint and you can keep
> pasting URLs manually — nothing breaks.

## Deploying

Add the same two `NEXT_PUBLIC_CLOUDINARY_*` variables in your Vercel project's
**Environment Variables**, then redeploy.
