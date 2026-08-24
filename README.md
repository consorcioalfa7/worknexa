# WorkNexa Ltd — Corporate Website

Production-ready corporate SaaS website for **WorkNexa Ltd** (UK B2B software company,
Company No. 17416565), built with Next.js 16, TypeScript, Tailwind CSS 4 and shadcn/ui.

> **Automate Work. Scale Faster.** — Intelligent workflow automation for modern businesses.

This repository contains the public marketing website for WorkNexa Ltd. It is designed to be
credible enough for Stripe business verification / KYB while remaining fully truthful about
currently available vs. planned functionality.

---

## Tech stack

- **Next.js 16** (App Router, Turbopack, Route Handlers)
- **TypeScript 5** (strict)
- **Tailwind CSS 4** + **shadcn/ui** (New York style)
- **Lucide** icons
- **Stripe** (optional, server-side only — subscription checkout + webhook)
- **OpenRouter** (optional, server-side only — AI assistant)
- **next/font** (Inter + JetBrains Mono)
- Native Next.js SEO (metadata API, sitemap.ts, robots.ts, manifest.ts, JSON-LD)

No database in V1 — configuration + environment-driven architecture keeps the door open for
future persistence.

---

## Development

```bash
# Install dependencies
bun install

# Run dev server (http://localhost:3000)
bun run dev

# Lint
bun run lint
```

---

## Environment variables

Copy `.env.example` to `.env` and configure as needed. All variables are optional — the site
runs truthfully without any of them (Stripe/AI/contact emails simply stay hidden).

### Required for production

```env
NEXT_PUBLIC_SITE_URL=https://worknexa.com
```

### Optional: contact emails (only rendered when set)

```env
NEXT_PUBLIC_SUPPORT_EMAIL=support@worknexa.com
NEXT_PUBLIC_SALES_EMAIL=sales@worknexa.com
NEXT_PUBLIC_LEGAL_EMAIL=legal@worknexa.com
NEXT_PUBLIC_SECURITY_EMAIL=security@worknexa.com
```

### Optional: Stripe (subscription billing)

Set all of these together, and only then set `NEXT_PUBLIC_STRIPE_ENABLED=true`. Pricing CTAs
automatically switch between Stripe Checkout and "Contact Sales" based on this flag.

```env
NEXT_PUBLIC_STRIPE_ENABLED=true
STRIPE_SECRET_KEY=sk_live_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...

STRIPE_PRICE_STARTER=price_...
STRIPE_PRICE_PROFESSIONAL=price_...
STRIPE_PRICE_BUSINESS=price_...
```

### Optional: AI assistant (OpenRouter)

```env
NEXT_PUBLIC_AI_ENABLED=true
OPENROUTER_API_KEY=sk-or-...
OPENROUTER_MODEL=openai/gpt-4o-mini
OPENROUTER_BASE_URL=https://openrouter.ai/api/v1
```

### Optional: contact-form webhook (Slack/Discord/Make/Zapier)

```env
CONTACT_WEBHOOK_URL=https://hooks.slack.com/services/...
```

---

## Stripe setup

1. Create a Stripe account at https://dashboard.stripe.com.
2. Create three recurring prices for the Starter (£19/mo), Professional (£49/mo) and
   Business (£99/mo) plans in GBP.
3. Copy each `price_...` ID into the corresponding `STRIPE_PRICE_*` env var.
4. Set your secret key, publishable key and webhook secret.
5. Flip `NEXT_PUBLIC_STRIPE_ENABLED=true`.
6. Configure a webhook endpoint in Stripe pointing to `https://worknexa.com/api/stripe/webhook`
   for the events: `checkout.session.completed`, `customer.subscription.created`,
   `customer.subscription.updated`, `customer.subscription.deleted`, `invoice.paid`,
   `invoice.payment_failed`.
7. Test the checkout flow end-to-end.

**Security:** The browser only ever sends an allowed `plan` slug (`starter`/`professional`/
`business`) to `/api/stripe/checkout`. The server maps that to a Stripe Price ID. Arbitrary
amounts or Price IDs from the browser are never accepted. The Stripe secret key is never
exposed to the browser.

---

## OpenRouter setup (AI assistant)

1. Create an account at https://openrouter.ai and generate an API key.
2. Set `OPENROUTER_API_KEY`, `OPENROUTER_MODEL`, and `OPENROUTER_BASE_URL`.
3. Flip `NEXT_PUBLIC_AI_ENABLED=true`. The floating AI assistant will then appear on every page.

When disabled, no AI UI is rendered and `/api/ai/chat` returns 503.

---

## Deployment (Vercel)

1. Push this repository to GitHub.
2. Import it into Vercel (https://vercel.com/new).
3. Configure the environment variables listed above in **Project Settings → Environment Variables**.
4. Deploy.
5. Set the production domain in Vercel and update `NEXT_PUBLIC_SITE_URL` to match.
6. Update the Stripe webhook endpoint to the production URL.

The project is fully compatible with Vercel's default Next.js runtime — no special configuration
required.

---

## Domain configuration

Set `NEXT_PUBLIC_SITE_URL` to your canonical production URL (e.g. `https://worknexa.com`).
This value is consumed by:

- canonical links
- sitemap URLs
- OpenGraph URLs
- JSON-LD structured data
- Stripe success/cancel return URLs

Never hardcode `localhost` in production metadata.

---

## Production checklist

See [`LAUNCH_CHECKLIST.md`](./LAUNCH_CHECKLIST.md) for a complete pre-launch checklist.

---

## Project structure

```
src/
  app/                    # App Router pages & API routes
    (public pages)
    legal/                # Legal policy pages
    checkout/             # Stripe success / cancel
    api/                  # Route handlers (stripe, contact, ai)
    layout.tsx            # Root layout with metadata + structured data
    page.tsx              # Homepage
    sitemap.ts            # sitemap.xml
    robots.ts             # robots.txt
    manifest.ts           # manifest.webmanifest
  components/
    ui/                   # shadcn/ui component library
    worknexa/             # WorkNexa-specific components (Navbar, Footer, Hero, etc.)
  config/                 # Centralised business configuration (single source of truth)
    company.ts            # Legal company info
    site.ts               # Site URL, emails, tagline
    products.ts           # Product architecture + status
    pricing.ts            # Pricing plans + Stripe price mapping
    navigation.ts         # Navbar + footer nav
    features.ts           # Feature flags (stripe, ai, account, etc.)
    currencies.ts         # Currency configuration
    integrations.ts       # Integration catalogue + status
  lib/
    db.ts                 # Prisma client (V1 unused — ready for future DB)
    utils.ts              # cn() helper
    legal-content.tsx     # LegalLayoutShell component
public/                   # Static assets (logo, favicon, og image, icons)
```

---

## Legal & compliance

- All company information is sourced from `src/config/company.ts`.
- Pricing CTAs react truthfully to feature flags.
- No fake testimonials, customer logos, certifications or "Coming Soon" filler.
- Legal pages are professional initial drafts tailored to a UK B2B SaaS company — review with
  qualified legal counsel before public launch.

---

© 2026 WorkNexa Ltd. All rights reserved.
Registered in England & Wales · Company No. 17416565
71–75 Shelton Street, Covent Garden, WC2H 9JQ, London, United Kingdom
