# WorkNexa — Launch Checklist

Pre-launch verification checklist. Do not deploy to production until every item is checked.

## Domain & environment

- [ ] Production domain purchased and DNS configured
- [ ] Domain verified in Vercel
- [ ] `NEXT_PUBLIC_SITE_URL` set to the canonical production URL (e.g. `https://worknexa.com`)
- [ ] `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` set (if using Google Search Console)

## Company identity (single source of truth)

- [ ] Company name verified: **WorkNexa Ltd**
- [ ] Company number verified: **17416565**
- [ ] Registered office verified: 71–75 Shelton Street, Covent Garden, WC2H 9JQ, London, UK
- [ ] Telephone verified: **+44 7451 245014**
- [ ] Registered office shown in footer and `/company`
- [ ] Company number shown in footer and `/company`

## Contact channels

- [ ] `NEXT_PUBLIC_SUPPORT_EMAIL` configured (or field hidden)
- [ ] `NEXT_PUBLIC_SALES_EMAIL` configured (or field hidden)
- [ ] `NEXT_PUBLIC_LEGAL_EMAIL` configured (or field hidden)
- [ ] `NEXT_PUBLIC_SECURITY_EMAIL` configured (or field hidden)
- [ ] Telephone number tested
- [ ] `/contact` form delivers submissions (via `CONTACT_WEBHOOK_URL` or alternative)

## Products & pricing

- [ ] Product statuses reviewed in `src/config/products.ts`
- [ ] Pricing reviewed in `src/config/pricing.ts`
- [ ] Plan descriptions accurate
- [ ] Currency display correct (GBP default)
- [ ] `/pricing` disclosure section accurate

## Legal pages

- [ ] Terms of Service reviewed
- [ ] Privacy Policy reviewed
- [ ] Refund & Cancellation Policy reviewed
- [ ] Cookie Policy reviewed
- [ ] Acceptable Use Policy reviewed
- [ ] AI Usage Policy reviewed (and updated if AI is enabled)
- [ ] Security Statement reviewed
- [ ] "Last updated" dates correct on every policy

## Stripe (only if enabling billing)

- [ ] Stripe account verified (KYB complete)
- [ ] `STRIPE_SECRET_KEY` set (server-side only — never `NEXT_PUBLIC_`)
- [ ] `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` set
- [ ] `STRIPE_WEBHOOK_SECRET` set
- [ ] `STRIPE_PRICE_STARTER`, `STRIPE_PRICE_PROFESSIONAL`, `STRIPE_PRICE_BUSINESS` set
- [ ] `NEXT_PUBLIC_STRIPE_ENABLED=true`
- [ ] Webhook endpoint registered in Stripe dashboard → `/api/stripe/webhook`
- [ ] Webhook events subscribed: `checkout.session.completed`, `customer.subscription.created`,
      `customer.subscription.updated`, `customer.subscription.deleted`, `invoice.paid`,
      `invoice.payment_failed`
- [ ] Checkout flow tested end-to-end (test mode → live mode)
- [ ] `/checkout/success` and `/checkout/cancel` tested
- [ ] Pricing CTAs route correctly to Stripe Checkout

## AI assistant (only if enabling AI)

- [ ] `OPENROUTER_API_KEY` set (server-side only)
- [ ] `OPENROUTER_MODEL` set
- [ ] `OPENROUTER_BASE_URL` set (or default used)
- [ ] `NEXT_PUBLIC_AI_ENABLED=true`
- [ ] AI assistant renders on every page
- [ ] `/api/ai/chat` tested with sample questions
- [ ] AI Usage Policy reflects enabled state

## SEO & metadata

- [ ] `<title>` and `<meta description>` unique on every route
- [ ] Canonical URLs present on every route
- [ ] OpenGraph image renders (`/og.png` 1200×630)
- [ ] Twitter card metadata present
- [ ] JSON-LD Organization + WebSite structured data present in root layout
- [ ] `sitemap.xml` accessible at `/sitemap.xml`
- [ ] `robots.txt` accessible at `/robots.txt`
- [ ] `manifest.webmanifest` accessible at `/manifest.webmanifest`
- [ ] Favicons (SVG + PNG) load correctly
- [ ] Apple touch icon loads correctly
- [ ] All routes return 200 (except `/not-a-real-page` → 404)

## Responsive & accessibility

- [ ] Mobile layout tested (320px, 375px, 414px widths)
- [ ] Tablet layout tested (768px, 1024px widths)
- [ ] Desktop layout tested (1280px, 1440px, 1920px widths)
- [ ] Navbar collapses to mobile menu on small screens
- [ ] Footer stacks correctly on mobile
- [ ] No horizontal overflow on any viewport
- [ ] Pricing cards stack on mobile
- [ ] Legal sidebar moves above content on mobile
- [ ] Skip-to-content link present and functional
- [ ] Keyboard navigation works (Tab, Shift+Tab, Enter, Esc)
- [ ] Focus-visible states visible
- [ ] Color contrast meets WCAG AA
- [ ] `prefers-reduced-motion` respected

## Performance

- [ ] No large unoptimised images
- [ ] Fonts loaded with `display: swap`
- [ ] Server components used where possible
- [ ] No unnecessary client components
- [ ] Lighthouse Performance score > 90 (target)

## Quality control

- [ ] No placeholder text ("Lorem ipsum", "TODO", "Company Name", "your@email.com", "John Doe")
- [ ] No fake social proof (testimonials, customer logos, awards, certifications)
- [ ] No fake compliance badges (SOC 2, ISO 27001, PCI DSS, Cyber Essentials, GDPR certified)
- [ ] No broken navigation links
- [ ] No console errors
- [ ] `bun run lint` passes cleanly
- [ ] All API routes handle errors gracefully (no stack traces leaked to client)

## Repository hygiene

- [ ] `.gitignore` excludes `.env`, `node_modules`, `.next/`
- [ ] No secrets committed (search for `sk_`, `whsec_`, `pk_live_`, `Bearer`)
- [ ] README accurate
- [ ] LAUNCH_CHECKLIST.md present
- [ ] `.env.example` complete and up to date
