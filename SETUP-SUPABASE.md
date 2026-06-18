# Managing PAVI products with Supabase

Your products now live in a Supabase database. You add, edit, delete, and
re-price them from Supabase's website — **no code changes, no redeploy.**
Changes appear on the live site within about a minute.

Until you finish the one-time setup below, the site keeps working using the
built-in copy of the 6 launch products (so nothing breaks in the meantime).

---

## One-time setup (≈ 10 minutes)

### 1. Create the project
1. Go to **https://supabase.com** → sign up (free) → **New project**.
2. Name it `pavi`, pick a region near India (e.g. Mumbai/Singapore), set a
   database password (save it somewhere safe), and create.

### 2. Create the table + load your products
1. In the project, open **SQL Editor** (left sidebar) → **New query**.
2. Open `supabase/schema.sql` from this repo, copy all of it, paste, click **Run**.
3. New query again → paste all of `supabase/seed.sql` → **Run**.
4. Open **Table Editor** → `products`: you should see your 6 items. 🎉

### 3. Connect the website
1. In Supabase: **Project Settings → API**.
2. Copy the **Project URL** and the **anon public** key.
3. In this repo, make a file called `.env.local` (copy `.env.example`) and fill in:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
   ```
4. On **Netlify** (when deployed): Site settings → Environment variables → add the
   same two variables, then redeploy.

Restart `npm run dev` after creating `.env.local`.

---

## Day-to-day: managing products

Everything happens in **Supabase → Table Editor → products**.

- **Add a product:** click **+ Insert row**. Fill in the fields (see below).
  `id` must be a unique slug like `luna-anklet` — it becomes the page URL
  `/shop/luna-anklet`.
- **Delete a product:** select the row → delete.
- **Change price / name / anything:** click the cell, edit, save.
- **Hide without deleting:** set `in_stock` to `false`.

### Field guide
| Field | What to put |
|-------|-------------|
| `id` | URL slug, unique, lowercase-with-dashes (e.g. `luna-anklet`) |
| `name` | Display name (e.g. `Luna Anklet`) |
| `price` | Whole rupees, no symbol (e.g. `699`) |
| `rating` | e.g. `4.9` — leave blank until you have real reviews |
| `reviews` | Number of reviews (e.g. `0`) |
| `badge` | `Bestseller`, `New`, etc. — or leave blank |
| `badge_style` | `gold` or `rose` (controls badge colour) — or blank |
| `icon` | Fallback drawing if no photo: `hoop`, `pendant`, `ring`, `chain`, `stud`, `bracelet` |
| `image_url` | (Legacy, optional) single photo URL. Prefer `images` below. |
| `images` | Gallery: one or more photo URLs. **First URL is the main image** shown on cards. Add more for the thumbnail gallery on the product page. |
| `tier` | `Starter`, `Everyday`, or `Statement` |
| `category` | One of: `Earrings`, `Necklaces`, `Rings`, `Anklets`, `Bracelets`, `Hand Chains` (controls the shop filter) |
| `blurb` | One short line shown on cards |
| `description` | Full paragraph on the product page |
| `details` | Bullet points. In the array editor add one line each. |
| `sort_order` | Lower numbers show first |
| `in_stock` | `true` to show, `false` to hide |

### Adding photos
1. Supabase → **Storage** → `product-images` bucket → **Upload** (one or more files).
2. For each file: click it → **Get URL** (public) → copy it.
3. Open the product's row → click the **`images`** cell → it opens an array editor →
   **add one URL per line** (the **first** one is the main image shown on cards;
   the rest become thumbnails on the product page) → save.

The site shows the photos when `images` has at least one URL, otherwise the
line-drawing icon.

---

## Notes
- The key in the website is the **anon** key. It can only *read* products — it
  can never change your data. All edits go through the dashboard. So it's safe
  that this key ships to the browser.
- `.env.local` is gitignored and never committed.
