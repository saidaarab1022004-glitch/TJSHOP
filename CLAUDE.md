# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

TJ STORE: a Moroccan general-goods store replacing https://tajirhor.youcan.store/. Built from [dropshipping-site-brief.md](dropshipping-site-brief.md), with these decisions from the owner that override the brief:

- **Cash on delivery only. No Stripe.** Checkout is a form (name, phone, city, address); `/api/order` sends the order to a Google Sheet through an Apps Script web app ([google-apps-script/Code.gs](google-apps-script/Code.gs)).
- **Arabic (default, RTL) + English**, with a switch button. Locale lives in the `tj-locale` cookie, so routes have no locale prefix and pages render per request.
- **Brand "Souk Fresh"** (December 2026, replaced "Majorelle" at the owner's request for colors that attract customers): emerald `#0F6B4F` brand, red-orange `#D4430C` for every buy/order button (white text, passes AA), red `#DC2626` sale, amber `--star` for ratings; tokens in [src/app/globals.css](src/app/globals.css). Font: Readex Pro (Arabic + Latin). Logo: SVG zellige star with TJ monogram in [src/components/brand-mark.tsx](src/components/brand-mark.tsx) and [src/app/icon.svg](src/app/icon.svg).
- **Product pages carry an inline COD order form** (Moroccan COD pattern); the cart stays for multi-item orders.
- Sliders use one scroll-snap `Carousel` ([src/components/carousel.tsx](src/components/carousel.tsx)): hero, mid-page promo banners, reviews. Baymard rules: auto-advance on desktop only, never on touch, with pause; on phones slides peek so swiping is obvious.
- Pages: `/categories` and `/categories/[id]` (category landing pages), `/blog` and `/blog/[slug]` (articles in [src/lib/blog.ts](src/lib/blog.ts)), plus FAQ, contact, about, legal.
- Reviews: customers submit through the product-page form → `/api/review` → "Reviews" sheet tab (pending). The owner copies approved ones into `data/reviews.json`. All displayed ratings and JSON-LD `aggregateRating` come from [src/lib/reviews.ts](src/lib/reviews.ts); the products.json `rating`/`reviewCount` placeholders are unused.
- Currency is MAD (assumed from the YouCan/Morocco context; set in [src/lib/config.ts](src/lib/config.ts)).

`builder-develop.zip` is Frappe Builder (an unrelated Python/Vue page builder) and is not part of this app. `TJ/TJ` is an empty placeholder file.

## Commands

```bash
npm install
npm run dev        # http://localhost:3000 (Turbopack; slow first compile per page, not representative)
npm run preview    # Cloudflare (OpenNext) build served by wrangler on :8787: use this to judge speed
npm run deploy     # build + deploy to Cloudflare Workers
npm run build
npm run typecheck
```

Node.js is not installed system-wide on the owner's machine. Earlier sessions used a portable Node in the session scratchpad, which may have been cleared. Wrangler needs Node >= 22.19 (pinned in `.node-version`).

**Hosting: Cloudflare Workers via `@opennextjs/cloudflare`** ([wrangler.jsonc](wrangler.jsonc), Worker name `tjshop`, `IMAGES` binding for next/image). Not Cloudflare Pages. Do not add `export const runtime = "edge"`: OpenNext runs the Node runtime. `NEXT_PUBLIC_*` vars are build-time (Workers Builds variables); `GOOGLE_SHEETS_*` are runtime Worker secrets.

Source images were resized with sharp (hero 1600 px, products 1000 px) to cut page weight.

## Architecture

- Next.js 15 App Router, React 19, TypeScript strict, Tailwind CSS 4 (no tailwind.config; theme in `globals.css` `@theme`), Zustand cart persisted to localStorage (`tj-cart`), lucide-react v1 (no brand icons; see `facebook-icon.tsx`).
- `src/lib/products.ts` is the only data access layer over `data/products.json`. Localized fields (`title`, `description`, variant `name`) are `{ ar, en }` objects; the other schema keys follow the brief exactly.
- Server components get text through `getI18n()` ([src/lib/i18n/server.ts](src/lib/i18n/server.ts)); client components use `useI18n()`. All UI strings are in [src/lib/i18n/dictionaries.ts](src/lib/i18n/dictionaries.ts); long-form FAQ, about and policy text is in [src/lib/content.ts](src/lib/content.ts).
- `computeTotals` ([src/lib/pricing.ts](src/lib/pricing.ts)) is shared by the client and `/api/order`. The API recomputes prices from product data and never trusts client prices.
- Use logical Tailwind utilities (`ms-`, `pe-`, `start-`, `end-`) so layouts work in RTL and LTR.
- Without `GOOGLE_SHEETS_WEBHOOK_URL`, records are logged in dev and fail in production (`src/lib/sheets.ts`).

## Honesty rules

Photos in `public/images` are Unsplash stand-ins (see `public/images/CREDITS.md`); never use photos showing another brand's logo. Product data is placeholder until the owner supplies real data. `data/reviews.json` is intentionally empty until real approved reviews exist. Do not invent testimonials, ratings or "verified" badges. Blog articles are general advice, not product claims. Scarcity text comes only from a real `stockCount`.
