# نواة Computer Store — Project Plan

## 1. Overview

| | |
|---|---|
| **Type** | Arabic-first computer and PC hardware store |
| **Primary market** | Egypt — locale `ar-EG`, prices in Egyptian pounds (EGP), nationwide delivery, Cairo pickup |
| **Scale** | 500+ products |
| **Catalog** | Gaming PCs, laptops, components, monitors, peripherals, networking, and accessories |
| **Variants** | Mixed — RAM/storage tiers, GPU configurations, colors, keyboard layouts, and single-SKU components |
| **Fulfillment** | Nationwide Egypt shipping plus local pickup in New Cairo |
| **Experience** | Arabic-only interface, full RTL layout, and persistent white/black themes |
| **Current delivery** | **Frontend only** — polished responsive UI backed by typed mock data and browser storage; no live database, auth, payments, or admin APIs |
| **Core features** | Catalog, technical search & filters, product comparison, cart, checkout UI, wishlist, reviews, sales, recommendations, and back-in-stock UI |

---

## 2. Tech Stack

| Layer | Choice (latest stable, July 2026) | Why |
|---|---|---|
| Frontend | **Next.js 16.3** (App Router, Turbopack) + **React 19.2** + **TypeScript** + **Tailwind CSS 4.3** | SSR/SSG for fast, SEO-friendly product pages; type safety matters once orders/inventory are real money |
| Backend | **Next.js Route Handlers** (same repo) on **Node.js 24 LTS** | One codebase, one deploy — no separate backend service needed at this scale. Node 24 is the current Active LTS line (Node 26 is newer but doesn't hit LTS until Oct 2026) |
| Database & hosting | **Supabase** (managed PostgreSQL 18) + **Prisma ORM 6** (6.19.0) | Managed Postgres with a generous free tier; Prisma sits on top for type-safe queries and migrations. Note: 6.19.0 is the final release on the v6 line — Prisma has since moved to v7, so 6.x gets no further feature updates, only relied on as-is |
| Auth | **Supabase Auth** | Bundled with the same project as the DB — one less service, one less bill. Handles email/password + OAuth out of the box |
| Payments | **Stripe** (Checkout + webhooks) | Industry standard, handles cards + Apple/Google Pay, strong docs. **Left unconfigured for now** — checkout flow gets scaffolded with a placeholder/test setup, real API keys go in whenever you're ready |
| Search & filters | **PostgreSQL full-text search** (built-in) | No extra service to run or pay for; Postgres's `tsvector`/`tsquery` handles keyword search and filters fine at this scale — can add Meilisearch later if it ever feels slow |
| Shipping | **Flat-rate** (configured in admin, e.g. by weight or order total) + local pickup | No carrier API needed — simpler to build and nothing extra to integrate |
| Images / file storage | **Supabase Storage** | Same project as the DB and auth — buckets + CDN delivery, no separate media vendor to manage |
| Notifications | **Resend** (email) + **WhatsApp** (order/shipping updates) | Email for formal receipts; WhatsApp for the updates customers actually read. WhatsApp needs a provider — Twilio's WhatsApp API is the fastest to set up, Meta's Cloud API is free but more setup work (see Open Questions) |
| Admin dashboard | Custom-built `/admin` routes (same app) | Tailored exactly to your catalog and workflows, not a generic tool |
| Analytics | **Google Analytics** + **Meta Pixel** | Just script tags, no backend work — tracks traffic and conversions from day one |
| Hosting (app) | **Vercel** | Built for Next.js, zero-config CI/CD |

### Current frontend boundary

- Product, category, review, and promotion data come from typed local fixtures.
- Cart, wishlist, comparison list, and theme preference persist in `localStorage`.
- Account, checkout, stock alerts, newsletter, and support forms are complete UI states only; submit actions do not call a backend.
- Stripe, Supabase, Prisma, Resend, WhatsApp, analytics, admin operations, and real inventory are deferred to the backend phase.

> **Note:** these are fast-moving ecosystems — re-check versions with `npm view <package> version` right before you scaffold, since patch releases ship every few weeks.

---

## 3. Data Model (high level)

```
User
 ├─ Address (multiple, shipping/billing)
 ├─ Order
 │    ├─ OrderItem (references Product/ProductVariant, qty, price at purchase)
 │    ├─ FulfillmentMethod (shipping | pickup)
 │    └─ PaymentStatus
 └─ Review (linked to a verified OrderItem)

Product
 ├─ Category (desktop | laptop | component | monitor | peripheral | networking | accessory)
 ├─ ProductVariant (optional — RAM/storage/GPU/color/layout, own SKU + stock count)
 ├─ TechnicalSpecification (CPU, GPU, RAM, storage, display, ports, power, dimensions, warranty)
 ├─ salePrice / onSale flag (optional, per product or variant)
 ├─ Images (Supabase Storage URLs)
 └─ Reviews

DiscountCode
 ├─ code (e.g. SAVE20), type (percentage | fixed)
 ├─ value, min order value, usage limit, expiry date
 └─ applied to Order at checkout

Wishlist
 └─ User ↔ Product (many-to-many, "save for later")

BackInStockSubscription
 └─ User/email ↔ ProductVariant — triggers a Resend/WhatsApp notification when restocked

Cart / CartItem
 └─ session-based for guests, user-linked once logged in

ComparisonList / ComparisonItem
 ├─ session-based for guests, user-linked once logged in
 ├─ maximum of 4 products at once
 └─ references Product and normalized TechnicalSpecification fields
```

Products without variants get a single implicit "default" variant internally — this keeps the schema consistent whether or not a product has options, instead of branching logic everywhere.

---

## 4. Feature Breakdown

### Customer-facing
- Arabic-only, RTL storefront with a persistent white/black theme switch
- Product catalog for desktops, laptops, components, monitors, peripherals, networking, and accessories
- Search & filters (price, category, brand, in-stock, CPU, GPU, RAM, storage, screen size, refresh rate, and relevant variant attributes)
- Product detail page: image gallery, configuration picker, stock status, technical specification table, reviews
- Product comparison:
  - Add/remove products from catalog cards and product detail pages
  - Persistent comparison tray that shows selected products and links to the full comparison page
  - Compare up to 4 products side by side using normalized technical specifications
  - Highlight differing values and provide a "show differences only" control
  - Remove individual products or clear the full comparison list
  - Responsive mobile presentation with horizontally scrollable columns and a sticky specification label column
- Related products / "you may also like" on product pages
- Recently viewed products
- Sale pricing (strikethrough original price + sale price where applicable)
- Discount / coupon codes applied at checkout
- Wishlist / save for later (logged-in users)
- Back-in-stock alerts — subscribe on an out-of-stock item, get notified via email/WhatsApp when it's back
- Cart (persists for guests via session, merges into account on login)
- Checkout:
  - Guest checkout + logged-in checkout
  - Choice of **shipping** (flat rate) or **local pickup** (no shipping cost, pickup location/time info)
  - Stripe payment — **scaffolded but left unconfigured/blank for now**, wire up real keys later
- Order confirmation + email receipt
- Account area: order history, order tracking status, saved addresses, wishlist
- Reviews & ratings, with a "verified buyer" badge tied to actual purchase
- Policy pages: shipping, returns, privacy, terms of service
- Newsletter signup
- Contact / customer support form

### Frontend-only implementation states
- Cart, wishlist, comparison, and recently viewed items behave locally in the browser
- Checkout includes shipping/local-pickup selection, discount UI, payment placeholder, and confirmation UI without charging a card
- Account, order tracking, back-in-stock, newsletter, and support screens use realistic empty, loading, success, and validation states without server calls

### Admin
- Product management: create/edit/archive, manage variants and stock counts, upload images
- Bulk product import/export via CSV — essential at 500+ SKUs, avoids manual one-by-one entry
- Sales & promotions: mark products/variants on sale, set sale price + optional date range
- Discount code management: create/edit codes, percentage or fixed amount, usage limits, expiry, min order value
- Order management: view orders, update fulfillment status, mark picked up/shipped, process refunds via Stripe
- Abandoned cart recovery: automatic email/WhatsApp nudge after a set delay on an abandoned cart
- Customer list/lookup
- Review moderation (approve/hide)
- Basic sales dashboard (revenue, top products, low-stock alerts)

---

## 5. Build Phases (current frontend delivery)

1. **Foundation & direction** — Next.js setup, Arabic RTL document, monochrome design tokens, responsive shell, white/black theme persistence
2. **Catalog system** — typed computer catalog, category navigation, reusable product cards, sale/stock states, image treatment
3. **Discovery** — client-side search, computer-specific filters, sort, recommendations, and recently viewed UI
4. **Product detail** — gallery, configuration options, technical specifications, stock state, review presentation, related products
5. **Comparison** — add/remove controls, persistent tray, four-product comparison page, difference highlighting, mobile table behavior
6. **Shopping state** — local cart and wishlist, quantity updates, totals, discount-code UI, shipping/local-pickup checkout UI
7. **Supporting screens** — account/order placeholders, support, policies, newsletter, stock alert, and realistic empty/success states
8. **Polish & verification** — accessibility, reduced motion, responsive pass, metadata, typecheck, lint, and production build

### Later backend delivery

Supabase, Prisma, authentication, Stripe, inventory, orders, notifications, reviews submission, admin dashboard, analytics, and production deployment integrations begin only after the frontend is approved.

---

## 6. Third-Party Accounts Needed (later backend phase)

- [ ] Supabase (Postgres + Auth + Storage, one project)
- [ ] Stripe
- [ ] Resend (email)
- [ ] WhatsApp provider — Twilio or Meta Cloud API (see open questions)
- [ ] Google Analytics
- [ ] Meta Pixel (Facebook Business account)
- [ ] Vercel

---

## 7. Not in Initial Scope (add later without much rework)

- Live backend APIs, database, authentication, payments, order processing, and inventory synchronization
- Admin dashboard functionality
- Multiple admin users with different permission levels — fine as a single admin login for now
- Gift cards

---

## 8. Open Questions (decide before/during Phase 1)

- Final approval of the working store name **نواة** and monochrome identity
- Final Arabic product copy and regional terminology
- Default theme on first visit: system preference vs. white theme
- Stripe go-live: when to swap test/placeholder keys for real ones
- WhatsApp provider: Twilio (faster to set up, paid per message) vs. Meta WhatsApp Cloud API (free tier, more setup/approval work)
- Flat-rate shipping tiers (by weight, order value, or region?) and pickup location(s)
- Tax handling — Stripe Tax (automatic) vs. manual rules
- Return/refund policy and how it's reflected in the admin flow
