# Supabase Setup Guide for Endra Jewelry

## Step 1: Create a Supabase Project

1. Go to https://supabase.com and sign up/login
2. Click **"New Project"**
3. Choose your organization
4. Enter project details:
   - **Name**: `endra-jewelry`
   - **Database Password**: Create a strong password (save it!)
   - **Region**: Choose closest to your customers (e.g., `us-east-1`)
5. Click **"Create new project"** and wait ~2 minutes

## Step 2: Get Your API Keys

1. In your Supabase dashboard, go to **Project Settings** (gear icon, bottom left)
2. Click **API** in the left sidebar
3. Copy these values:
   - **Project URL** (e.g., `https://abcdefgh12345678.supabase.co`)
   - **anon/public** API key (starts with `eyJ...`)

## Step 3: Configure Your Website

Open `js/supabase.js` and replace the placeholder values:

```javascript
const SUPABASE_URL = 'https://YOUR_PROJECT_ID.supabase.co';
const SUPABASE_ANON_KEY = 'eyJYOUR_ANON_KEY_HERE...';
```

**Important**: Keep the anon key secret. Do not commit it to public repos if the repo is public.

## Step 4: Create the Products Table

### Option A: Using the Table Editor (GUI)

1. In Supabase dashboard, click **Table Editor** (left sidebar)
2. Click **New table**
3. Enter table name: `products`
4. Enable **Row Level Security (RLS)** — this is important
5. Check **Enable Realtime** if you want live updates
6. Click **Save**
7. Click **New column** and add these columns:

| Column Name | Type | Default | Primary | Nullable |
|------------|------|---------|---------|----------|
| `id` | `uuid` | `gen_random_uuid()` | YES | NO |
| `name` | `text` | — | NO | NO |
| `price` | `numeric` | — | NO | NO |
| `category` | `text` | — | NO | NO |
| `material` | `text` | — | NO | YES |
| `availability` | `text` | `'in-stock'` | NO | NO |
| `image` | `text` | — | NO | YES |
| `story` | `text` | — | NO | YES |
| `description` | `text` | — | NO | YES |
| `size` | `text` | — | NO | YES |
| `details` | `text` | — | NO | YES |
| `created_at` | `timestamptz` | `now()` | NO | NO |

### Option B: Using SQL Editor

1. Click **SQL Editor** (left sidebar)
2. Click **New query**
3. Paste and run:

```sql
-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  price numeric NOT NULL,
  category text NOT NULL,
  material text,
  availability text NOT NULL DEFAULT 'in-stock',
  image text,
  story text,
  description text,
  size text,
  details text,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read products (public catalog)
CREATE POLICY "Allow public read access" ON products
  FOR SELECT USING (true);

-- Only authenticated users can insert
CREATE POLICY "Allow authenticated insert" ON products
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- Only authenticated users can update
CREATE POLICY "Allow authenticated update" ON products
  FOR UPDATE USING (auth.role() = 'authenticated');

-- Only authenticated users can delete
CREATE POLICY "Allow authenticated delete" ON products
  FOR DELETE USING (auth.role() = 'authenticated');

-- Enable realtime
ALTER PUBLICATION supabase_realtime ADD TABLE products;
```

## Step 5: Create Storage Bucket for Images

1. Click **Storage** (left sidebar)
2. Click **New bucket**
3. Name: `products`
4. Check **Public bucket** (so images are accessible without auth)
5. Click **Save**

### Set Storage Policies

1. Click the `products` bucket
2. Go to **Policies** tab
3. Add these policies:

**For SELECT (public read):**
- Name: `Allow public read`
- Allowed operation: `SELECT`
- Target roles: `anon, authenticated`
- Policy definition: `true`
- Click **Save policy**

**For INSERT (admin only):**
- Name: `Allow authenticated upload`
- Allowed operation: `INSERT`
- Target roles: `authenticated`
- Policy definition: `true`
- Click **Save policy**

**For DELETE (admin only):**
- Name: `Allow authenticated delete`
- Allowed operation: `DELETE`
- Target roles: `authenticated`
- Policy definition: `true`
- Click **Save policy**

## Step 6: Set Up Authentication

1. Click **Authentication** (left sidebar)
2. Go to **Providers** tab
3. Make sure **Email** provider is enabled (default)
4. Under **Email provider** settings:
   - **Confirm email**: Toggle OFF (simpler for admin use)
   - **Secure email change**: ON
   - **Secure password change**: ON

### Create Your Admin User

1. Go to **Users** tab
2. Click **Add user**
3. Enter your admin email and password
4. Click **Create user**

Or sign up via the website by temporarily enabling sign-ups:
```javascript
// In browser console on any page:
supabase.auth.signUp({ email: 'your@email.com', password: 'yourpassword' })
```

### Disable Public Signups (Recommended)

After creating your admin account:

1. Go to **Authentication > Providers**
2. Under **Email**, set **Enable Signup** to OFF
3. This prevents random people from creating accounts

## Step 7: Insert Sample Products (Optional)

In the SQL Editor, run:

```sql
INSERT INTO products (name, price, category, material, availability, image, story, description, size, details) VALUES
('Desert Moon Ring', 189, 'rings', 'Sterling Silver & Moonstone', 'in-stock', 'images/product-1.jpg', 'Inspired by the luminous desert moon over Sedona red rocks.', 'A handcrafted sterling silver ring featuring a natural moonstone centerpiece.', 'Adjustable 6-9', 'Sterling silver (.925), natural rainbow moonstone, oxidized finish.'),
('Turquoise Journey Bracelet', 245, 'bracelets', 'Sterling Silver & Turquoise', 'in-stock', 'images/product-2.jpg', 'A journey through the Southwest, captured in silver and stone.', 'Five hand-selected turquoise cabochons set in sterling silver bezels.', '7.5 inch', 'Sterling silver, genuine Sleeping Beauty turquoise, toggle clasp.'),
('Bohemian Leaf Earrings', 128, 'earrings', 'Gold-plated Brass', 'in-stock', 'images/product-3.jpg', 'Delicate leaves dancing in the warm canyon breeze.', 'Intricately textured leaf-shaped earrings with a warm gold finish.', '2.5 inch drop', '18k gold-plated brass, surgical steel posts.'),
('Amethyst Spirit Necklace', 320, 'necklaces', 'Sterling Silver & Amethyst', 'in-stock', 'images/product-4.jpg', 'The stone of spiritual wisdom, cradled in silver.', 'A raw amethyst crystal pendant suspended from a hand-woven sterling silver chain.', '18 inch chain', 'Sterling silver, raw Brazilian amethyst, lobster clasp.'),
('Sedona Sunset Ring', 165, 'rings', 'Copper & Carnelian', 'in-stock', 'images/product-5.jpg', 'The fiery colors of a Sedona sunset, captured forever.', 'A warm copper band featuring a faceted carnelian stone that glows like the desert sun.', 'Sizes 6-10', 'Pure copper, faceted carnelian, sealed finish.'),
('Woven Earth Anklet', 85, 'anklets', 'Waxed Cord & Beads', 'in-stock', 'images/product-6.jpg', 'Barefoot dances under the stars.', 'Hand-woven adjustable anklet with natural wooden beads and brass accents.', 'Adjustable 8-10 inch', 'Waxed cotton cord, natural wood beads, brass findings.'),
('Golden Horizon Necklace', 295, 'necklaces', 'Gold Vermeil & Citrine', 'redesign', 'images/product-7.jpg', 'Where the golden desert meets the endless sky.', 'A stunning gold vermeil pendant featuring a pear-shaped citrine gemstone.', '20 inch chain', '18k gold vermeil over sterling silver, natural citrine.'),
('Midnight Garden Pendant', 210, 'pendants', 'Sterling Silver & Onyx', 'out-of-stock', 'images/product-8.jpg', 'A secret garden blooming under the midnight stars.', 'An ornate sterling silver pendant with black onyx center stone.', 'Pendant 1.5 inch', 'Sterling silver, natural black onyx, oxidized details.');
```

## Step 8: Deploy Your Website

Upload all files to your GitHub Pages (or any static host):
```
index.html
catalog.html
product.html
custom.html
about.html
contact.html
admin.html
css/styles.css
js/app.js
js/supabase.js
images/
```

The site will work immediately. If Supabase is not configured, it falls back to localStorage + default products.

## Security Summary

| Resource | Public Access | Auth Required |
|----------|--------------|---------------|
| Read products | YES (anyone) | No |
| Add/Edit/Delete products | NO | Yes (admin) |
| Read images | YES (public bucket) | No |
| Upload/Delete images | NO | Yes (admin) |
| Admin panel access | NO | Yes (Supabase Auth) |
| Language/content settings | Per-device (localStorage) | No |

## Troubleshooting

### "Supabase not configured" warning
- Check `js/supabase.js` — make sure URL and key are filled in
- Make sure there are no typos

### Products not loading from Supabase
- Open browser DevTools (F12) → Console
- Check for CORS errors or connection errors
- Verify the `products` table exists in Table Editor
- Check RLS policies are correct

### Admin login not working
- Verify user exists in Authentication > Users
- Check email/password are correct
- Check that Email provider is enabled
- Look at Network tab for auth API errors

### Images not uploading
- Verify `products` bucket exists in Storage
- Check storage policies allow INSERT for authenticated users
- Check file size limits (default 50MB)

## File Structure (Final)

```
├── index.html          (Home - featured products from Supabase)
├── catalog.html        (Catalog - products from Supabase with filters)
├── product.html        (Product detail - single product from Supabase)
├── custom.html         (Custom design request form)
├── about.html          (Our Story page)
├── contact.html        (Contact + FAQ page)
├── admin.html          (Admin panel - Supabase auth + CRUD + storage)
├── css/
│   └── styles.css      (All styling)
├── js/
│   ├── supabase.js     (Supabase config + data layer)
│   └── app.js          (UI logic, language system, cart)
├── images/             (Static images)
└── SUPABASE_SETUP.md   (This file)
```
