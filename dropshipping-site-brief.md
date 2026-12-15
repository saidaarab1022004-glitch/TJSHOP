# Dropshipping Store — Build Brief for AI Website Coder

> **How to use this file:** Paste the whole thing into your AI coder (Claude, Cursor, Bolt, Lovable, v0, etc.).
> Replace every `{{PLACEHOLDER}}` with your real values before sending. Delete sections you don't need.

---

## 1. One-line goal

Build a fast, modern, mobile-first **dropshipping e-commerce store** that lets visitors browse products, add to cart, and check out — optimized for conversions and ad traffic.

---

## 2. Tech stack (pick one; default = first)

- **Framework:** Next.js 15 (App Router) + React + TypeScript
- **Styling:** Tailwind CSS + shadcn/ui components
- **State/Cart:** React Context or Zustand (persist cart to `localStorage`)
- **Payments:** Stripe Checkout (test mode first)
- **Data:** Start with a local `products.json`; make it trivial to swap for Shopify Storefront API / Supabase later
- **Deploy target:** Vercel

> If the builder is a no-code/low-code tool, honor the same structure and pages; stack details are flexible.

---

## 3. Brand & design

- **Store name:** `{{STORE_NAME}}`
- **Niche / what you sell:** `{{NICHE e.g. minimalist home gadgets}}`
- **Vibe:** clean, premium, trustworthy, high-conversion (think Allbirds / Gymshark / Oura)
- **Primary color:** `{{#HEX}}`  **Accent:** `{{#HEX}}`  **Background:** near-white / near-black for dark mode
- **Typography:** one modern sans-serif (e.g. Inter / Geist); large bold headings, generous whitespace
- **Logo:** text logo fallback if no asset provided
- **Must support:** light + dark mode, fully responsive (mobile → desktop)

**Design rules**
- No generic "AI template" look. Strong visual hierarchy, real spacing rhythm, rounded-2xl cards, subtle shadows.
- Fast perceived load: skeleton loaders, optimized images (`next/image`), lazy loading.
- Accessible: semantic HTML, alt text, focus states, contrast ≥ WCAG AA.

---

## 4. Pages & routes

| Route | Purpose |
|---|---|
| `/` | Home / landing — hero, value props, featured products, social proof, CTA |
| `/products` | Catalog grid with filters (category, price) + sort |
| `/products/[slug]` | Product detail — gallery, price, variants, qty, add-to-cart, reviews, trust badges |
| `/cart` | Cart drawer or page — line items, qty edit, remove, subtotal, checkout button |
| `/checkout` | Stripe Checkout redirect (or embedded) |
| `/success` | Order confirmation after payment |
| `/about` | Brand story / trust |
| `/contact` | Contact form (name, email, message) |
| `/faq` | Shipping, returns, delivery time |
| `/legal/privacy`, `/legal/terms`, `/legal/refund` | Policy pages (critical for ad platforms) |

---

## 5. Core features (must-have)

- **Product catalog** driven by data file/API — each product: `id, slug, title, description, price, compareAtPrice, images[], category, variants[], rating, reviewCount, inStock`
- **Search** + **category filter** + **price sort**
- **Cart**: add/remove/update qty, persists across refresh, badge count in header, slide-out drawer
- **Checkout** via Stripe (test keys), order summary, shipping fields
- **Responsive header** with logo, nav, search, cart icon, mobile menu
- **Footer** with newsletter signup, links, payment icons, socials
- **SEO**: per-page `<title>`/meta, Open Graph tags, sitemap, clean slugs, structured data (Product schema)
- **Performance**: Lighthouse ≥ 90 on mobile

---

## 6. Conversion / trust elements (dropshipping-specific)

- Sticky "Add to Cart" bar on mobile product pages
- **Urgency/scarcity** (optional, honest only): "Only X left", countdown for promos
- **Social proof**: star ratings, review snippets, "10,000+ happy customers" band
- **Trust badges**: secure checkout, money-back guarantee, free/tracked shipping, SSL
- **Free shipping threshold** progress bar in cart ("$X away from free shipping")
- **Announcement bar** at top (shipping promo / discount code)
- **Email capture** popup or footer with discount incentive
- Clear **shipping & returns** info on every product page (set realistic delivery expectations)

---

## 7. Sample data (use/extend this)

```json
[
  {
    "id": "1",
    "slug": "aurora-led-lamp",
    "title": "Aurora LED Sunset Lamp",
    "description": "Projects a warm sunset glow. 16 colors, remote control, USB-powered.",
    "price": 29.99,
    "compareAtPrice": 49.99,
    "category": "Lighting",
    "images": ["/products/lamp-1.jpg", "/products/lamp-2.jpg"],
    "variants": [{ "name": "Color", "options": ["White", "Black"] }],
    "rating": 4.7,
    "reviewCount": 1283,
    "inStock": true
  }
]
```

> Generate 8–12 realistic placeholder products in the `{{NICHE}}` niche with this exact schema and placeholder images.

---

## 8. Payments setup (Stripe)

- Use **Stripe Checkout** in **test mode**.
- Read keys from env: `STRIPE_SECRET_KEY`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`.
- Create a server route `/api/checkout` that builds a Stripe session from the cart and redirects.
- Do **not** hardcode keys. Add `.env.example`.
- After payment, redirect to `/success` and clear the cart.

---

## 9. Non-functional requirements

- TypeScript strict mode, no `any` where avoidable
- Reusable components (`ProductCard`, `CartItem`, `Button`, `Badge`, `Rating`, etc.)
- Clean folder structure; comments where logic is non-obvious
- Works with `npm install && npm run dev` out of the box
- Include a `README.md`: setup, env vars, how to add products, how to deploy to Vercel

---

## 10. Deliverables

1. Full working codebase with all pages above
2. Seed product data + placeholder images
3. Working cart + Stripe test checkout
4. `README.md` + `.env.example`
5. Mobile-first, light/dark, SEO-ready

---

## 11. Build order (do it in this sequence)

1. Scaffold project + Tailwind + layout (header/footer)
2. Product data + catalog grid + product detail page
3. Cart (context + drawer + persistence)
4. Checkout + Stripe + success page
5. Home landing page + trust/conversion elements
6. Static pages (about, contact, faq, legal)
7. SEO, performance pass, polish

---

### Fill-in checklist before sending
- [ ] Store name
- [ ] Niche / products
- [ ] Brand colors
- [ ] Stripe keys ready (test)
- [ ] Logo asset (optional)
