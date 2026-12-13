# [BRAND] — Premium Bag Store

A complete, deployable online bag store built with Vite 6 + React 19 + TypeScript + Tailwind v4.

Built from three motion specs:
- **A** = Camera-move storefront (NAÏADE) → **Home Page** — one pinned 1500svh stage, Lenis + single rAF loop, WebP frame-sequence canvas, preloader, rail, product cards, closing sheet, bag drawer.
- **B** = SushiConveyorMenu → **BagConveyor** — belt physics, drag/flick, hover lift, autoplay, keyboard, dialog fly-in, focus trap.
- **C** = PushpinTearFooter → **Site Footer** — pin drop, rip, flaps, re-rip, grain, live clock.

Theme: burgundy (#6b1426), black (#0b0708), beige/cream (#f1e8da). Dark-only.
Fonts: Mazius Display (self-hosted), Albert Sans, Martian Mono.

## Stack

- Vite 6 + React 19 + TypeScript
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Lenis (smooth scroll, single rAF loop — no GSAP/Motion)
- `@shopify/storefront-api-client` (headless Shopify cart)
- `react-router` (routing)

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. Copy env and configure Shopify
cp .env.example .env
# Edit .env with your Shopify domain and Storefront API token

# 3. Prepare assets (see Asset prep below)
#   - Place public/fonts/MaziusDisplay.woff2
#   - Encode public/frames/d/ and public/frames/m/ WebP sequences
#   - Set FRAME_COUNT in src/lib/frames.ts
#   - Add bag photos to public/media/

# 4. Run dev
npm run dev

# 5. Lint and build
npm run lint      # tsc --noEmit
npm run build     # vite build
npm run preview   # local production preview
```

## Asset prep

### Font (Mazius Display)

1. Place `MaziusDisplay.woff2` at `public/fonts/MaziusDisplay.woff2`.
2. The `@font-face` is declared in `src/index.css` with `font-display: swap`.
3. Do NOT hotlink the font.

### Film → WebP frames

The home page runs on a WebP frame sequence. Supply your own 24fps film:
- Wide hero shot of the bags → macro on bag 1 (clasp/stitching) → bag 2 → bag 3 → rewind.

```bash
# Landscape (desktop)
ffmpeg -i film.mp4 -vf "fps=24,scale=1920:-2" -c:v libwebp -quality 80 public/frames/d/c%03d.webp

# Portrait (mobile, 9:16)
ffmpeg -i film.mp4 -vf "fps=24,crop=ih*9/16:ih,scale=960:-2" -c:v libwebp -quality 80 public/frames/m/c%03d.webp
```

Then count your frames and set `FRAME_COUNT` in `src/lib/frames.ts` to match.

### Bag photos (for BagConveyor)

Top-down/flat-lay bag photos on a transparent square canvas, WebP, ~1000px. Place in `public/media/` and reference from `src/content.ts`.

## Shopify Setup Guide

This section explains how to configure Shopify for the frontend. The setup has two parts: Storefront API configuration and cart/checkout wiring.

### 1. Create Your Shopify Store

#### 1.1 Create Your Shop
1. Go to [Shopify](https://www.shopify.com/) and create a store
2. Set your store name, currency (INR), time zone, and locale

#### 1.2 Add Products
Navigate to **Products → Add product** and create your bag collection:

**Required fields for each bag:**
- **Title**: e.g., "The Atelier Tote"
- **Description**: Full description (appears on product pages)
- **Handle**: Lowercase slug for the URL (e.g., `atelier-tote`) — **this is what goes in `/product/:handle`**
- **Product type**: e.g., "Handbag", "Tote", "Backpack"
- **Tags**: Helpful for filtering

**Pricing:**
- Set price in **INR** (Indian Rupees)
- Example: `42000` for ₹42,000

**Images:**
- Upload top-down/flat-lay photos (transparent WebP ~1000px for BagConveyor)
- Add 3-5 lifestyle photos per product
- Primary image is the BagConveyor image

**Variants (optional):**
- Size, color, material variants if applicable

#### 1.3 Create Collections
**Products → Collections → Create collection**
- Title: "Handbags", "Totes", "Backpacks"
- Add relevant products to each
- Enable "Auto-rule" if desired

#### 1.4 Enable Storefront API
**This is critical — without this, the frontend won't connect to Shopify.**

1. Go to **Apps → Develop apps → Create app**
2. Name it: "Bag Store Storefront"
3. Check **Configure Shopify admin API access**
4. Click **Create**

**In the app dashboard, under "Storefront API access":**
- Check these **scopes** (required for the frontend):
  - `unauthenticated_read_product_listings` ← **required**
  - `unauthenticated_read_cart` ← **required**
  - `unauthenticated_write_cart` ← **required**
  - `unauthenticated_write_customers` ← **required for newsletter**
- Click **Save**

**Copy the Storefront API token** — you'll need this for the env vars.

#### 1.5 Configure Shipping
**Settings → Shipping and delivery**
- Set up shipping zones for India
- Add rates (e.g., "Standard: 5-7 business days", "Express: 2-3 business days")
- Enable "Free shipping threshold" if desired
- Under "Local pickup" if you have a workshop

#### 1.6 Set Up Payments
**Settings → Payments**
- Enable UPI (BHIM, PhonePe, Google Pay)
- Enable Credit/Debit Cards
- Enable Cash on Delivery (COD) if you want it
- The frontend doesn't configure payments — they're all in Shopify admin

### 2. Environment Configuration

#### 2.1 Copy Env File
```bash
cd /workspace
cp .env.example .env
```

#### 2.2 Fill in Your Shopify Credentials
Edit `.env`:
```
VITE_SHOPIFY_DOMAIN=your-store-name.myshopify.com
VITE_SHOPIFY_STOREFRONT_TOKEN=shpat_your_storefront_token_here
```

**Where to find these:**

| Variable | Where to find it |
|----------|-----------------|
| `VITE_SHOPIFY_DOMAIN` | Your store URL, e.g., `mybrand.myshopify.com` |
| `VITE_SHOPIFY_STOREFRONT_TOKEN` | Apps → Develop apps → [Your app] → Storefront API access → Token |

#### 2.2 Test Locally
```bash
npm run dev
```

Visit `http://localhost:5173`:
- If env vars are set → the app connects to Shopify API
- If env vars are **empty** → the app falls back to mock data in `src/content.ts` so it still runs locally

### 3. How the Cart Works

The frontend uses Shopify's **Storefront API** cart endpoints:

| Action | API Call | What happens |
|--------|----------|-------------|
| **Add to bag** | `cartLinesAdd` | Adds item to a Shopify cart, returns `cartId` |
| **View bag** | Opens drawer → shows items in `localStorage` | Cart persists across page loads |
| **Checkout** | Redirects to `cart.checkoutUrl` | Goes to Shopify's hosted checkout |

**Cart lifecycle:**
1. First "Add to bag" → API creates a cart → saves `cartId` in `localStorage`
2. Subsequent adds → add lines to existing cart
3. "View bag" → reads from `localStorage` + fetches current cart state
4. "Checkout" → builds URL: `/cart/{cartId}` → redirects to Shopify checkout

### 4. Newsletter Signup

The footer newsletter uses the **customer creation** endpoint:

```typescript
// api/newsletter.ts (already in the project)
await client.customer.create({
  email,
  marketingOptIn: true,
});
```

**Requirements:**
- Set `VITE_SHOPIFY_DOMAIN` and `VITE_SHOPIFY_STOREFRONT_TOKEN` on your hosting provider
- On Vercel: add as project env vars
- On Netlify: add to site settings

**Flow:**
1. User enters email + clicks "Subscribe"
2. Frontend calls `/api/newsletter` (POST with `{email}`)
3. Backend creates Shopify customer with marketing opt-in
4. Response: `{"success": true, "message": "Subscribed"}` or error
5. UI shows toast: "you're on the list"

### 5. Product Page Setup

#### 5.1 Product Handle
When you add a product in Shopify, the **Handle** field creates the URL:
- Example: Handle = `atelier-tote`
- The frontend routes to: `/product/atelier-tote`
- **Important**: The handle must match one of the `id` values in your `src/content.ts` mock data OR the frontend will show "Bag not found"

#### 5.2 Product Data the Frontend Expects
The frontend (`src/pages/ProductPage.tsx`) reads:
- `product.id` → should match Shopify product Handle
- `product.name`, `product.eyebrow`, `product.material`
- `product.specs` → array of `[label, value]` pairs
- `product.price` → in INR
- `product.image` → image URL

**If your Shopify product handle doesn't match the mock data IDs**, the product page will show "Bag not found". You have two options:

**Option A: Update mock data IDs**
Edit `src/content.ts` and set the `id` field to match your Shopify product handles:
```ts
export const products: Product[] = [
  {
    id: 'atelier-tote',     // must match Shopify handle
    index: '01',
    eyebrow: 'Handbag',
    name: ['The Atelier', 'Tote'],
    material: 'Full-grain Italian leather',
    description: '...',
    image: '/media/bag-01.webp',
    specs: [['Dimensions', '36 × 30 × 14 cm'], ['Material', 'Full-grain Italian leather'], ['Hardware', 'Solid brass']],
    price: 42000,
  },
  // ...repeat for other bags
];
```

**Option B: Use Shopify's native product pages**
Disable the custom product page and let Shopify's default product pages handle `/products/:handle` instead.

### 6. Collection / BagConveyor Setup

#### 6.1 Collections Must Match
The BagConveyor displays products from Collections. Ensure:

1. Create Collections in Shopify: "Handbags", "Totes", "Backpacks"
2. Add the relevant products to each collection
3. The frontend's `BagConveyor` fetches products from these collections

**If collections are empty or misconfigured**, the BagConveyor will show no items.

#### 6.2 Grid Page (/shop)
The `/shop` page shows:
- BagConveyor belt at the top (header)
- Product grid below with filter buttons (All/Handbags/Totes/Backpacks)
- Each card has "Add to bag" → drawer UI

### 7. Testing the Integration

#### 7.1 Local Development
```bash
npm run dev
```

Test these scenarios:

| Scenario | Expected |
|----------|----------|
| **Page loads** | If env vars set → "Loading products from Shopify..." then items appear. If empty → mock data shows. |
| **Add to bag** | Item count in Nav badge increases. Drawer opens with item. |
| **View bag** | Drawer shows item(s), subtotal, "Checkout" button |
| **Checkout** | Redirects to `https://your-store.myshopify.com/cart/{cartId}` |
| **Newsletter** | Email submitted → toast "you're on the list" |

#### 7.2 Common Issues

| Problem | Cause | Fix |
|---------|-------|-----|
| "Network error" on add-to-bag | Wrong env vars or Shopify API not enabled | Double-check `.env` values. Ensure Storefront API scopes are checked. |
| Products show "Bag not found" | Product handle doesn't match `id` in `src/content.ts` | Either update the `id` fields in content.t, OR use Shopify's native product pages |
| Newsletter "Subscription failed" | Missing API credentials on hosting | Set env vars on Vercel/Netlify dashboard |
| Cart empty after refresh | `localStorage` cleared or different browser | This is expected on first visit — add an item again |
| Checkout redirects to empty cart | Cart ID expired or API limit reached | Refresh page and add item again |

### 8. Deployment Checklist

#### 8.1 Vercel Deployment
```bash
# 1. Install Vercel CLI
npm i -g vercel

# 2. Deploy
vercel

# 3. Set env vars in dashboard
#   - Project Settings → Environment Variables
#   - Key: VITE_SHOPIFY_DOMAIN, Value: your-store.myshopify.com
#   - Key: VITE_SHOPIFY_STOREFRONT_TOKEN, value: shpat_...
```

#### 8.2 Netlify Deployment
```bash
# 1. Install Netlify CLI
npm i -g netlify-cli

# 2. Deploy
netlify deploy --build

# 3. Set env vars
#   - Site Settings → Build & deploy → Environment variables
#   - Same two keys as above
```

#### 8.3 Custom Domain
1. Buy a domain (Namecheap, GoDaddy, etc.)
2. In your hosting dashboard (Vercel/Netlify), add the domain
3. Update nameservers per provider instructions
4. Update `public/sitemap.xml` and `public/robots.txt` with your domain
5. Wait for DNS propagation (usually 5-30 minutes)

#### 8.4 Post-Deploy Testing
Visit your custom domain and test:
- [ ] Home page loads with film
- [ ] BagConveyor shows products
- [ ] Add to bag works
- [ ] Drawer opens
- [ ] Checkout redirects correctly
- [ ] Newsletter signup works
- [ ] All navigation works (no 404s)
- [ ] Responsive at mobile widths (390px, 768px, 1280px, 1920px)

### 9. Going Live

#### 9.1 Final Checks
Before making the store public:

1. ✅ All products have images and prices in INR
2. ✅ Collection pages work
3. ✅ Add-to-bag works end-to-end
4. ✅ Checkout redirects to Shopify (not a broken page)
5. ✅ Newsletter signup works
6. ✅ No console errors in browser devtools
7. ✅ Mobile responsive (test on actual phone if possible)
8. ✅ Lint passes: `npm run lint`
9. ✅ Build passes: `npm run build`

#### 9.2 Launch
1. Share your domain URL
2. Share on social media (Instagram, WhatsApp)
3. Monitor orders in Shopify admin
4. Fulfill orders as they come in

#### 9.3 Ongoing Maintenance
- Restock products when inventory low
- Add new collections/products via Shopify admin
- Update seasonal content
- Monitor checkout analytics in Shopify


## Routes

| Route | Description |
|-------|-------------|
| `/` | Home — pinned film stage + product cards + closing sheet + BagConveyor |
| `/shop` | BagConveyor header + product grid with filters |
| `/product/:handle` | Bag detail page — gallery, variants, specs, care, shipping |
| `/about` | About the atelier |
| `/contact` | Contact + email, Instagram, WhatsApp |
| `/faq` | Frequently asked questions |
| `/policies/shipping` | Shipping policy |
| `/policies/returns` | Returns policy |
| `/policies/privacy` | Privacy policy |
| `/policies/terms` | Terms of service |
| `/track-order` | Order tracking |

## Newsletter signup

The footer newsletter submits to `/api/newsletter` (serverless endpoint).
- **Vercel**: deploy `api/newsletter.ts` as a serverless function.
- **Netlify**: deploy as a Netlify Function at `/.netlify/functions/newsletter`.

Set the same `VITE_SHOPIFY_DOMAIN` and `VITE_SHOPIFY_STOREFRONT_TOKEN` env vars on your hosting provider.

## Deploy

### Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set env vars in Vercel dashboard or CLI:
vercel env add VITE_SHOPIFY_DOMAIN
vercel env add VITE_SHOPIFY_STOREFRONT_TOKEN
```

Or connect your GitHub repo to Vercel and configure env vars in the dashboard.
Build command: `npm run build`
Output directory: `dist`

### Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --build
```

Set env vars in Netlify dashboard.
Build command: `npm run build`
Publish directory: `dist`

### Custom domain

Configure your custom domain in your hosting provider's dashboard and update `sitemap.xml`/`robots.txt` with your domain.

## Quality checks

```bash
npm run lint      # TypeScript check — must pass
npm run build     # Vite build — must pass
```

- No sideways scroll at 390, 768, 1280, 1920px.
- Each product card arrives exactly as the camera settles.
- Rewind lands on the wide shot before the cream sheet rises.
- BagConveyor drag, keyboard, and dialog work; reduced-motion shows static layout.
- Preloader waits for the film, gives up after 6s.

## Customising

Replace placeholder values in `src/content.ts`:
- `brand.name` — your brand name
- `brand.collection` — collection name
- `products` — your real bag data (name, material, price, specs, images)
- `footer.columns` — your shop links
- Footer props in `App.tsx` / `src/components/Footer.tsx` — brand, email, socials

## License

MIT — build something beautiful.