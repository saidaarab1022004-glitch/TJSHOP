# TJ STORE

A fast, mobile-first store for TJ STORE, in Arabic (right-to-left) and English with a switch button. Customers pay **cash on delivery**, and orders go straight into a **Google Sheet**.

Built with Next.js 15 (App Router), React 19, TypeScript (strict), Tailwind CSS 4 and Zustand.

## Run it locally

You need [Node.js](https://nodejs.org) 22.19 or newer.

```bash
npm install
cp .env.example .env.local   # then fill in the values (optional for local testing)
npm run dev
```

Open http://localhost:3000.

If `GOOGLE_SHEETS_WEBHOOK_URL` is empty, orders still work locally: they are printed in the terminal instead of being sent to the sheet. In production a missing URL makes the order fail with an error, so no order is ever silently lost.

Other commands: `npm run build`, `npm start`, `npm run typecheck`, `npm run deploy` (build and deploy to Cloudflare from your computer).

**To judge speed, use `npm run preview`**: it builds the Cloudflare version and serves it on http://localhost:8787, as customers will get it. `npm run dev` compiles each page the first time you open it, so it is always slow and is not what customers see.

## Environment variables

| Variable | Required | What it does |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | yes in production | Your domain, e.g. `https://tjstore.ma`. Used for the sitemap, Open Graph and structured data. |
| `GOOGLE_SHEETS_WEBHOOK_URL` | yes in production | The Apps Script web-app URL (see below). |
| `GOOGLE_SHEETS_SECRET` | yes | Any long random string; must equal `SECRET` in the Apps Script. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | no | Digits only, e.g. `212600000000`. Shows a WhatsApp button on every page. |

## Google Sheet for orders

1. Create a new Google Sheet.
2. In it, open **Extensions → Apps Script**, delete the sample code and paste [google-apps-script/Code.gs](google-apps-script/Code.gs).
3. Change `SECRET` at the top to a long random string.
4. Click **Deploy → New deployment → Web app**. Set **Execute as: Me** and **Who has access: Anyone**, then deploy and authorize.
5. Copy the web-app URL (ends in `/exec`) into `GOOGLE_SHEETS_WEBHOOK_URL`, and the secret into `GOOGLE_SHEETS_SECRET`.

The sheet gets four tabs automatically: **Orders**, **Contact**, **Newsletter** and **Reviews**. Every order has an order number, the customer's details, the items with chosen options, the totals, and a `status` column (`new`) you can update as you confirm and ship.

If you edit the script later, deploy a **new version** of the same deployment so the URL stays the same.

Prices are recalculated on the server from `data/products.json`, so a customer cannot change prices in their browser.

## Adding and editing products

Products live in [data/products.json](data/products.json). Each product:

```json
{
  "id": "13",
  "slug": "my-new-product",
  "title": { "ar": "اسم المنتج", "en": "Product name" },
  "description": { "ar": "الوصف", "en": "Description" },
  "price": 199,
  "compareAtPrice": 299,
  "images": ["/products/my-new-product-1.jpg"],
  "category": "electronics",
  "variants": [{ "name": { "ar": "اللون", "en": "Color" }, "options": ["Black", "White"] }],
  "rating": 4.6,
  "reviewCount": 12,
  "inStock": true,
  "stockCount": 5,
  "featured": true
}
```

- `id` and `slug` must be unique. The slug is the URL: `/products/my-new-product`.
- `category` is one of `electronics`, `home`, `perfumes`, `fashion`, `beauty` (edit the list in [src/lib/config.ts](src/lib/config.ts)).
- `compareAtPrice` is the old price, shown crossed out. Use `null` for none.
- `stockCount` is optional. When it is 10 or less the page shows "Only X left", so keep it true.
- `featured: true` shows the product on the home page.
- Variant options are written in English; Arabic labels for common colors are in `optionLabel` in [src/lib/format.ts](src/lib/format.ts).
- Images: put photos (jpg or webp, square, about 1200×1200) in `public/images/products/`, or use full URLs from your YouCan CDN (`cdn.youcan.shop`). Photos are resized and converted automatically.

**The 13 products and their photos (free Unsplash stand-ins, see public/images/CREDITS.md) are placeholders.** Replace them with your real products before launch. The `rating` and `reviewCount` fields in products.json are not shown anywhere: star ratings on the site are calculated only from approved reviews (below).

### Customer reviews

Every product page has a **Write a review** button. Reviews go to the **Reviews** tab of your Google Sheet with status `pending`; nothing is published automatically.

To publish a review, copy it into [data/reviews.json](data/reviews.json) and redeploy:

```json
[
  { "id": "r1", "productId": "1", "name": "Salma", "city": "Rabat", "rating": 5, "text": "...", "date": "2026-12-14" }
]
```

- `productId` is the product's `id` from products.json. Leave it out for a general store review (shown on the home page only).
- To show a screenshot of a real customer message (WhatsApp, Instagram), put the image in `public/images/reviews/` and add `"image": "/images/reviews/salma.jpg"`. Hide phone numbers and names the customer did not agree to share.
- The home page reviews slider, the product page stars and the star rating sent to Google all appear automatically once there is at least one review, and stay hidden while the file is empty. Only add reviews real customers wrote.

### Blog

Articles are in [src/lib/blog.ts](src/lib/blog.ts), in Arabic and English. The four included articles are general buying advice to start with: edit them, remove them, or copy one to write a new article. `products` lists product slugs shown under the article.

## Store settings

[src/lib/config.ts](src/lib/config.ts): currency, free-shipping threshold (299 MAD), shipping fee (30 MAD), discount codes (`WELCOME10` = 10%), delivery days, return days, Facebook link.

Texts for both languages are in [src/lib/i18n/dictionaries.ts](src/lib/i18n/dictionaries.ts). FAQ, about and policy texts are in [src/lib/content.ts](src/lib/content.ts). **Review the policy pages with your real business details before launch.** Facebook and TikTok ad review checks them.

Brand colors (emerald green, red-orange buy buttons) are CSS variables at the top of [src/app/globals.css](src/app/globals.css). The logo is an SVG in [src/components/brand-mark.tsx](src/components/brand-mark.tsx); the favicon is [src/app/icon.svg](src/app/icon.svg). Hero slider text is in `slides` in the dictionaries; its photos are set at the top of [src/app/page.tsx](src/app/page.tsx). Category photos are `categoryImages` in [src/lib/config.ts](src/lib/config.ts). The promo banners in the middle of the home page take their discount from your real product prices and their free-shipping amount from config.

## Deploy to Cloudflare Workers

The site runs on Cloudflare Workers through the official Next.js adapter, [OpenNext](https://opennext.js.org/cloudflare). Settings are in [wrangler.jsonc](wrangler.jsonc) and [open-next.config.ts](open-next.config.ts). Use **Workers**, not Pages: Cloudflare Pages cannot run this app's server pages and order API.

1. In the Cloudflare dashboard, go to **Workers & Pages → Create → Workers → Import a repository** and pick this GitHub repository.
2. Name the Worker **`tjshop`**. It must match `"name"` in `wrangler.jsonc`; if you use another name, change both `tjshop` values in that file.
3. Build settings:
   - **Build command:** `npx opennextjs-cloudflare build`
   - **Deploy command:** `npx opennextjs-cloudflare deploy`
4. Under **Settings → Build → Variables and secrets**, add `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_WHATSAPP_NUMBER`. They are written into the pages when the site is built.
5. Under **Settings → Variables and Secrets** (the Worker's runtime settings), add `GOOGLE_SHEETS_WEBHOOK_URL` and `GOOGLE_SHEETS_SECRET` as **Secret**. Without them, orders fail on purpose.
6. Redeploy. Every push to `main` then deploys automatically.

Cloudflare builds with Node.js 22.19 (set in [.node-version](.node-version)); Wrangler needs 22.19 or newer. To test the Cloudflare version on your own computer, run `npm run preview` (http://localhost:8787). OpenNext warns that Windows is not fully supported, so trust the Cloudflare build over a local Windows one.

## Deploy to Vercel (alternative)

1. Push this folder to a GitHub repository.
2. On [vercel.com](https://vercel.com), click **Add New → Project** and import the repository. The defaults are correct.
3. Under **Environment Variables**, add the variables from the table above.
4. Deploy, then add your domain under **Settings → Domains** and set `NEXT_PUBLIC_SITE_URL` to it (redeploy after changing it).

## Project structure

```
data/                 products.json, reviews.json
google-apps-script/   Code.gs for the Google Sheet
public/               logo and product images
src/app/              pages and API routes (/api/order, /api/lead)
src/components/       UI components
src/lib/              config, product data access, cart store, pricing, i18n
```

To switch from `products.json` to Shopify, Supabase or an API later, rewrite only [src/lib/products.ts](src/lib/products.ts); every page reads products through it.
