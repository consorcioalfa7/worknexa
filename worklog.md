# WorkNexa Ltd — Production Build Worklog

This file is the shared worklog for all agents building the WorkNexa Ltd
corporate SaaS website (Next.js 16 + App Router + TypeScript + Tailwind 4).

Coordination rules:
- Each agent appends a new section starting with `---` containing Task ID, Agent, Task, Work Log, Stage Summary.
- Read previous entries before starting work to avoid duplication.
- Do NOT overwrite existing content.

Project root: `/home/z/my-project`
Output target: GitHub repo `https://github.com/consorcioalfa7/worknexa.git` (branch `main`)

---
Task ID: 5
Agent: api-routes-builder
Task: Build /api/stripe/checkout, /api/stripe/webhook, /api/stripe/portal, /api/contact, /api/ai/chat

Work Log:
- Read prior worklog and existing config files (`features.ts`, `pricing.ts`, `site.ts`, `company.ts`) to align with project conventions.
- Installed `stripe@22.5.0` package (was missing from package.json) so dynamic imports resolve at runtime.
- Created `src/app/api/stripe/checkout/route.ts`:
  - Returns 503 when `features.stripe.enabled === false`.
  - Accepts only `{ plan: "starter" | "professional" | "business", customerEmail? }` — NEVER an arbitrary amount or Price ID from the browser.
  - Resolves Stripe Price ID server-side via `getStripePriceId(plan)`.
  - Dynamically imports `stripe` (no top-level import) with `apiVersion: "2024-06-20" as any`.
  - Creates a `subscription`-mode Checkout Session with success/cancel URLs built from `site.url`.
  - Wraps in try/catch; logs only `err.type` (or "unknown"); returns generic 500 — never leaks Stripe error objects.
- Created `src/app/api/stripe/webhook/route.ts`:
  - 503 when `STRIPE_WEBHOOK_SECRET` or `STRIPE_SECRET_KEY` missing.
  - Reads raw body with `req.text()` (NOT `req.json()` — required for signature verification).
  - Verifies signature via `stripe.webhooks.constructEvent`; returns 400 on failure.
  - Switch dispatches `checkout.session.completed`, `customer.subscription.created/updated/deleted`, `invoice.paid`, `invoice.payment_failed`, plus a default logger.
  - Logs only `event.type` — never payloads, secrets, or card info.
  - V1 has no DB: handlers acknowledge only, return `{ received: true }`.
  - `runtime = "nodejs"` declared.
- Created `src/app/api/stripe/portal/route.ts`:
  - 503 when Stripe disabled/unconfigured.
  - Returns 503 with "contact support" message — V1 has no auth/db, so we deliberately do NOT create insecure customer-email lookup.
  - File-level docstring describes the future secure flow: NextAuth session → DB lookup → verified Stripe customer ID → `billingPortal.sessions.create`.
- Created `src/app/api/contact/route.ts`:
  - Honeypot field `companyWebsite`: silently returns 200 success if populated (bot trapped, no processing).
  - `sanitise()` helper strips control chars, collapses whitespace, trims.
  - Validates name (1–120), email (regex + ≤320), subject (1–200), message (10–4000), businessName (optional ≤200).
  - Forwards sanitised payload to `CONTACT_WEBHOOK_URL` if set, with 8s timeout. Failures logged server-side only; never surfaced to client.
  - When no webhook configured, logs only `{ name.slice(0,40), subject.slice(0,40) }` — NEVER the email or full message.
  - Returns truthful success message (no fake "Message sent successfully").
- Created `src/app/api/ai/chat/route.ts`:
  - 503 when `features.ai.enabled === false` or `OPENROUTER_API_KEY` missing.
  - Validates `messages` array: 1–20 items, each `role ∈ {user,assistant,system}`, content 1–4000 chars after trim.
  - Builds system prompt server-side (WorkNexa guardrails: only configured facts, identify uncertainty, no regulated advice, point to /pricing and /legal/*).
  - Calls `${OPENROUTER_BASE_URL || "https://openrouter.ai/api/v1"}/chat/completions` with `Authorization: Bearer ${OPENROUTER_API_KEY}`, model from `OPENROUTER_MODEL || "openai/gpt-4o-mini"`, `stream: false`.
  - Returns `{ reply }` on success; on error logs only a 120-char message prefix, returns generic 500.
  - `OPENROUTER_API_KEY` is server-only — never exposed as `NEXT_PUBLIC_*`.
  - `runtime = "nodejs"` declared.
- All 5 routes use `export const dynamic = "force-dynamic"` and (where applicable) `runtime = "nodejs"`.
- Ran `bun run lint` — clean, no errors or warnings.

Stage Summary:
- Five secure route handlers shipped under `src/app/api/`:
  - `stripe/checkout/route.ts` — subscription Checkout Session creator
  - `stripe/webhook/route.ts` — signature-verified event receiver (logging-only in V1)
  - `stripe/portal/route.ts` — stub returning 503 with documented future secure flow
  - `contact/route.ts` — validated, honeypotted contact form with optional webhook forwarding
  - `ai/chat/route.ts` — OpenRouter chat completions proxy with server-side system prompt
- Security posture: no secrets leaked to the client, no Stripe/OpenRouter error objects exposed, no arbitrary amounts or Price IDs accepted, no insecure customer lookup, full payloads never logged.
- Added `stripe@22.5.0` to dependencies.
- `bun run lint` passes clean.
- Ready for downstream agents to wire UI components (checkout buttons, contact form submit, AI chat widget) to these endpoints.

---
Task ID: 4-a
Agent: commercial-pages-builder
Task: Build /products, /solutions, /pricing, /integrations pages

Work Log:
- Read worklog.md (only header present — no prior agent entries to coordinate against).
- Audited design-system exports in src/components/worknexa/* and configs in src/config/* to learn exact prop contracts (PageShell/PageHeader, SectionHeader, FeatureCard, ProductCard/ProductGrid, PricingCard/PricingGrid, IntegrationCard/IntegrationGrid, StatusBadge, WorkflowDiagram, FAQ, CTABanner, CTAButton, TrustSection). Confirmed configs: company, site, products (+ statusLabel), pricing (+ defaultCurrency, pricingPlans), integrations (+ integrationCategories), features (stripe flag), currencies.
- Confirmed existing src/app/page.tsx pattern (server component, PageShell wrapper, wn-container sections, semantic HTML, British English copy) and reused the same conventions.
- Built src/app/products/page.tsx:
  * PageShell + PageHeader (eyebrow "Products").
  * ProductGrid rendered inside catalogue section.
  * "Architecture" section with 4 FeatureCards (Workflow, Operations, AI assistance, Integrations) + a "How the products fit together" explainer card.
  * "Availability" section explaining Available / Early Access / Planned truthfully, plus a live summary list of all 4 products' current statuses (sourced from products config via statusLabel), with a note that availability is configuration-driven.
  * CTABanner at bottom.
  * metadata with title "Products" + ≤160-char description, canonical alternates, openGraph.
  * JSON-LD SoftwareApplication schema for WorkNexa Workflow only (name, applicationCategory "BusinessApplication", operatingSystem "Web", description, publisher = company.legalName, offers from Starter plan GBP £19). NO aggregateRating, NO reviews.
- Built src/app/solutions/page.tsx:
  * PageShell + PageHeader (eyebrow "Solutions", title "Built for the way modern businesses operate").
  * 6 solution cards (Workflow Automation, Business Operations, Productivity, AI-Assisted Workflows, Integrations, Operational Visibility) via FeatureCard.
  * "Illustrative workflow" section reusing <WorkflowDiagram /> with explicit caption that it is illustrative and not all depicted nodes/integrations are currently available.
  * "Why it matters" outcomes section (Reduce manual work / Stay organised / Improve consistency).
  * CTABanner.
  * metadata title "Solutions", canonical, OG.
- Built src/app/pricing/page.tsx:
  * PageShell + PageHeader (eyebrow "Pricing", title "Transparent subscription plans", description references GBP + auto-renewal).
  * PricingGrid (default GBP currency), with a conditional note that depends on features.stripe.enabled.
  * "Pricing disclosure" section with all 6 required bullets (GBP, billing period, taxes, auto-renew, cancellation policy, plan functionality depends on configuration).
  * "Need help choosing?" section with CTAButton to /contact (primary) and /support (outline), plus a plan-comparison card.
  * FAQ with the 4 specified items (billing, cancellation, free trial, taxes).
  * CTABanner.
  * metadata title "Pricing", canonical, OG.
- Built src/app/integrations/page.tsx:
  * PageShell + PageHeader (eyebrow "Integrations").
  * IntegrationGrid (all categories) at top.
  * "Categories" section: anchor-link nav (6 category pills with counts) + per-category sections each rendering an explanatory FeatureCard + filtered IntegrationGrid (filter=category). Each section has id="category-<lowercase>" with scroll-mt-24.
  * "Built for developers" teaser linking to /developers, with an illustrative API request example block and a link to /developers#api.
  * CTABanner with primary "Contact Sales" (/contact) and secondary "View Pricing" (/pricing) overrides.
  * metadata title "Integrations", canonical, OG.
- All four pages: server components (no "use client"), TypeScript strict, import type { Metadata } from "next", British English copy, configs consumed (no hardcoded company info), semantic HTML (section/h2/h3/p/ul/li/nav), mobile-first responsive grids that collapse to 1 column on mobile.
- Ran `bun run lint` — clean (no errors, no warnings).

Stage Summary:
- Files created:
  * src/app/products/page.tsx
  * src/app/solutions/page.tsx
  * src/app/pricing/page.tsx
  * src/app/integrations/page.tsx
- All four commercial pages consume the existing design-system components and configs only; no new components introduced.
- /products includes a truthful SoftwareApplication JSON-LD schema (no fake ratings/reviews) and a transparent availability model reflecting the products config.
- /pricing includes a Stripe-KYB-friendly disclosure section and FAQ covering billing, cancellation, trials and taxes.
- /integrations includes 6 category sections with anchor navigation, per-category IntegrationGrid filtering, and a developer teaser with an illustrative API example.
- Lint passes cleanly. Dev server log shows no compile errors.
- Routes already listed in sitemap.ts and navigation.ts (no nav/sitemap changes required).

---
Task ID: 4-b
Agent: company-pages-builder
Task: Build /company, /contact, /support, /security, /trust, /developers pages

Work Log:
- Read worklog.md to confirm prior context (project scaffolded, design system + configs already exist).
- Read all relevant WorkNexa components (PageShell, PageHeader, SectionHeader, FeatureCard, CTABanner, CTAButton, CompanyDetails, TrustSection, FAQ, ContactForm, StatusBadge) and configs (company, site, features, navigation) to align with the existing design system.
- Created `src/app/company/page.tsx`:
  - PageHeader with company.longDescription.
  - Mission/Vision section rendered as two FeatureCards (Target, Eye icons).
  - CompanyDetails block for statutory identity (company number, registered office, telephone, website, registered in).
  - "What we do" grid of 8 FeatureCards covering B2B SaaS, workflow automation, business software, operational productivity, cloud software, AI-assisted productivity, integrations, developer platform.
  - Business positioning card listing the primary SIC (62012) plus additional SIC codes (62090, 63110, 63120) rendered as a clean list with a "Primary" badge.
  - Markets section reading company.markets from config (UK primary, then EU/international).
  - CTABanner (Contact Sales + View Pricing).
  - No fabricated founding story, employee count, founders, investors, customer stats, etc.
- Created `src/app/contact/page.tsx`:
  - Two-column layout (lg:grid-cols-2): left = ContactForm (client component, included as-is), right = contact info card.
  - Right column shows WORKNEXA LTD, clickable telephone, registered office, support email ONLY when site.emails.support is non-null (NEVER renders fake support@domain emails).
  - Stylised SVG map placeholder (abstract street grid + river + pin) — no third-party Google Maps embed for privacy.
  - FAQ with 4 contact-related questions.
- Created `src/app/support/page.tsx`:
  - 6 sections as cards: Getting Started, Plans & Billing, Subscription Management, Technical Support, Account Questions, Contact WorkNexa.
  - Subscription Management links to /legal/refunds at a high level (no fake ticket numbers).
  - Contact WorkNexa card shows telephone always, support email only when configured.
  - Detailed cards section repeats each area with 2-3 paragraphs of genuine help.
  - FAQ with 8 support questions (no fake ticket numbers).
  - CTABanner (Contact Support + View Pricing).
- Created `src/app/security/page.tsx`:
  - Truthful language throughout ("WorkNexa uses security-focused software development practices"). NO claims of SOC 2, ISO 27001, PCI DSS, Cyber Essentials or GDPR certification.
  - Sections: Security Principles (4 FeatureCards), Payment Security (uses features.stripe.enabled to branch copy truthfully), Secret Management (env vars, server-side only), Application Security (5 cards: server-side validation, access-control architecture, dependency management, secure config, controlled error handling), Privacy (data minimisation with link to Privacy Policy), Responsible Disclosure (only rendered when site.emails.security is configured).
  - CTA linking to /legal/security (Security Statement) and /trust.
- Created `src/app/trust/page.tsx`:
  - Factual trust items (UK Registered Company, B2B Software, Workflow Automation, Subscription Software, Security-Focused Development) — NO fake compliance badges.
  - CompanyDetails block.
  - Link grid to all 7 /legal/* routes (privacy, terms, refunds, cookies, acceptable-use, ai-policy, security).
  - Payment & data practices section (uses features.stripe.enabled to branch copy).
  - Contact section (telephone always, support email only when configured).
- Created `src/app/developers/page.tsx`:
  - PageHeader making clear it is "the future technical foundation of WorkNexa".
  - 5 sections each with an `id` anchor (api, webhooks, authentication, sdks, api-reference) for footer deep links.
  - Each section explicitly explains it is architecture-planned, NOT a live production API. StatusBadge tone="planned" used throughout.
  - ONE clearly labeled documentation example with a heading "Documentation example — not a live endpoint", rendered inside a `<pre>` with `bg-card border border-border rounded-lg p-4 overflow-x-auto text-xs`.
  - Final availability note card with the exact required text.
  - CTABanner primary={Contact Sales}.
- All pages export `metadata` with the correct title and a canonical URL.
- British English copy throughout (organise, recognised, minimisation, etc.).
- All pages consume configs (company, site, features) and never hardcode contact details / SIC codes / emails.
- Ran `bun run lint` — passed cleanly with zero errors.

Stage Summary:
- 6 new App Router pages created in `src/app/`: company, contact, support, security, trust, developers.
- All pages are server components (only the included ContactForm is a client component) and consume the shared design system + central configs.
- No fake claims (no testimonials, no customer stats, no certifications, no fake emails, no fake ticket numbers, no fabricated founding story). Payment security and developer platform copy branches truthfully on feature flags.
- ESLint passes with zero errors. Dev server log shows clean startup.
- Pages depend on /legal/* routes for some links (privacy, terms, refunds, cookies, acceptable-use, ai-policy, security) — these are expected to be created by another agent; navigation.ts already references them so they are part of the planned site map.

---
Task ID: 4-c
Agent: legal-pages-builder
Task: Build /legal/* pages, /checkout/success, /checkout/cancel, /not-found

Work Log:
- Read worklog.md and explored project structure (configs at @/config, worknexa components, legal-layout shell).
- Confirmed LegalLayout wraps PageShell via LegalLayoutShell; consumed company/site/features configs.
- Built 7 legal pages under src/app/legal/, each with `metadata` export and a `LegalDoc` payload dated "1 January 2026":
  - terms/page.tsx — 18 sections: identity (company 17416565, Shelton Street registered office), scope, accounts, subscriptions & recurring billing via Stripe, plan changes, cancellation, acceptable use (links to AUP), IP, service availability, third-party integrations, AI-assisted functionality (links to AI policy), limitation of liability, termination, changes, communications, governing law (England & Wales), contact. Cross-links to /legal/refunds, /legal/acceptable-use, /legal/privacy, /legal/ai-policy.
  - privacy/page.tsx — 13 sections including data controller identity, categories of personal data (account, transaction metadata, support, technical, website usage, AI conversations conditionally on features.ai.enabled), purposes & lawful basis, UK GDPR obligations (responsible, no "100% compliant" claim), third-party processors (Stripe + OpenRouter conditional), international transfers (IDTA), retention, rights, cookies/security cross-links, children, changes, contact.
  - refunds/page.tsx — 10 sections: subscription billing, automatic renewal, how to cancel (customer portal conditional via features.customerPortal.enabled), access after cancellation (continues until end of paid period), refund requests (no auto refund for unused mid-cycle portion), failed payments, statutory rights (Consumer Contracts Regulations 2013), changes, contact. No mention of free trials.
  - cookies/page.tsx — 8 sections: minimal approach, essential cookies (session, preferences, security), no non-essential tracking in V1, future consent architecture, third-party cookies (Stripe conditional on features.stripe.enabled), managing via browser, changes, contact.
  - acceptable-use/page.tsx — 12 sections: general responsibilities, unlawful activities, unauthorised access, malware & malicious automation, abuse & spam, privacy violations (UK GDPR), service disruption, content restrictions, enforcement, reporting, changes. Tailored to B2B workflow software.
  - ai-policy/page.tsx — 10 sections. Conditional banner at top: if features.ai.enabled false, displays "WorkNexa's AI-assisted features are not currently enabled on this website. This policy will apply when AI functionality is activated." Covers AI features, errors/hallucinations, user responsibility, not professional advice, sensitive information, third-party AI providers (OpenRouter), acceptable use, changes, contact.
  - security/page.tsx — 12-13 sections (numbered conditionally on site.emails.security): security principles, payment security (Stripe conditional), secret management (server-side env vars), application security, access control, dependency management, secure configuration, error handling & monitoring, privacy & data minimisation, responsible disclosure (only rendered if site.emails.security configured), explicit no-certification-claims section (no SOC 2/ISO 27001/PCI DSS/Cyber Essentials/GDPR certification), changes, contact.
- Built 2 checkout pages:
  - checkout/success/page.tsx — PageShell + PageHeader, CheckCircle2 icon, body states "Stripe returned you to WorkNexa", suggests checking email for receipt (no invented transaction details), CTAButtons to /support and /contact. metadata robots { index: false, follow: false }.
  - checkout/cancel/page.tsx — PageShell + PageHeader, XCircle icon, body states checkout cancelled and no payment was taken, CTAButtons to /pricing and /contact. metadata robots { index: false, follow: false }.
- Built src/app/not-found.tsx — PageShell, polished centered card with subtle gradient text "404", grid background + spotlight, branded WorkNexa badge, friendly message, CTAButtons (Home + Contact), and a 2×2 grid of suggested links (Home, Products, Pricing, Contact). No internal error or stack trace exposure.
- Used British English throughout (e.g. "organise", "authorised", "recognise", "behaviour", "licence" as noun).
- Each legal page consumes `company` config (legalName, registeredOffice, companyNumber, telephone, registeredIn) for identity and contact sections; privacy and security additionally consume `site.emails` and `features` for conditional content.
- All pages are server components with `import type { Metadata } from "next"`; semantic HTML (`<section>`, `<h2>`, `<h3>`, `<p>`, `<ul>`, `<strong>`).
- Fixed a typo in ai-policy (space-xl-3 -> space-y-3) and verified no JSX/escape issues with apostrophes.
- Ran `cd /home/z/my-project && bun run lint 2>&1 | tail -40` — eslint reported zero errors/warnings. Dev log shows clean startup.

Stage Summary:
- 10 files delivered: 7 legal pages, 2 checkout result pages, 1 custom 404.
- All legal pages use the existing LegalLayout shell and produce substantive British-English legal text with 8–18 sections each, cross-linked to one another and to /contact.
- Content is truthful about WorkNexa being a UK B2B SaaS company; no fake certifications (SOC 2 / ISO 27001 / PCI DSS / Cyber Essentials / GDPR), no "100% GDPR compliant" claims, no free-trial mentions in refunds page.
- Conditional rendering respects feature flags: AI policy shows disabled banner when features.ai.enabled === false; cookies/security reflect features.stripe.enabled; refunds reflects features.customerPortal.enabled; security responsible-disclosure section only renders when site.emails.security is configured.
- checkout/success and checkout/cancel both set `robots: { index: false, follow: false }` and avoid inventing unverified transaction details.
- not-found.tsx is visually polished (gradient 404, grid background, spotlight, suggested links) and exposes no internal errors.
- Lint clean. Dev server running without errors.

---
Task ID: 6-7
Agent: orchestrator (main)
Task: Responsive + SEO optimization pass, self-verification with Agent Browser, git push to GitHub

Work Log:
- Generated PNG brand assets (og.png 1200x630, apple-touch-icon.png 180x180, favicon-32.png, icon-192.png, icon-512.png) from SVGs using sharp for maximum cross-platform social-media and PWA compatibility
- Updated layout.tsx icons + OpenGraph + Twitter metadata to reference PNG assets (SVG kept as fallback for icon)
- Updated manifest.ts icons array to include all PNG sizes
- Removed conflicting static public/robots.txt (now generated by src/app/robots.ts route handler)
- Added data-scroll-behavior="smooth" to html element to silence Next.js 16 warning
- Wrote comprehensive README.md (tech stack, dev setup, env vars, Stripe/OpenRouter setup, Vercel deployment, project structure)
- Wrote LAUNCH_CHECKLIST.md (pre-launch verification across 9 categories)
- Updated .gitignore to exclude .env, dev/server logs, .zscripts runtime artifacts, /upload/, /tool-results/, /tests/, /download/, /skills/
- Removed .env from git tracking via `git rm --cached .env` (file kept locally, no longer committed)
- Set git identity (DarkToolsLabs)
- Ran `bun run lint` — clean (zero errors, zero warnings)
- Started dev server, verified all 20 routes return 200, /not-a-real-page returns 404 with custom not-found page
- Verified API routes: POST /api/contact returns 200 with success message on valid input + 400 on invalid; POST /api/stripe/checkout returns 503 when Stripe disabled (truthful fallback); POST /api/ai/chat returns 503 when AI disabled
- Verified sitemap.xml valid XML with all 20 URLs + lastmod + changefreq + priority
- Verified robots.txt valid format with Host + Sitemap directives
- Verified manifest.webmanifest valid
- Verified JSON-LD Organization + WebSite structured data render on homepage with full company info (name, address, telephone, company number)
- Verified head metadata: title, description, keywords, canonical, OG (title/description/url/site_name/locale/image/type), Twitter card, robots, theme-color, viewport, author, creator, publisher, manifest link, all favicon variants
- Self-verified with Agent Browser:
  * Homepage renders correctly (title "WorkNexa — Business Automation Software", H1 "Automate Work. Scale Faster.", all sections visible)
  * Mobile viewport 390x844 (iPhone 14): no horizontal overflow (scrollWidth == viewportWidth), navbar collapses to "Open menu" button correctly, mobile menu opens with all nav links + telephone
  * Pricing page renders with all 4 plans, disclosure section, FAQ
  * Contact page renders with all 5 form fields + Send button + telephone + FAQ
  * Contact API endpoint verified working via direct POST (returns {"ok":true,"message":"Thanks — your message has been received..."})
  * /legal/refunds page renders with H1, sidebar with all 7 legal docs, numbered sections (1. Overview through 5. Access after cancellation)
  * /not-a-real-page returns custom 404 with "We couldn't find that page" + suggested links
  * No console errors (only normal HMR/Fast Refresh dev messages)

Stage Summary:
- All 20 production routes verified returning HTTP 200
- 404 page verified
- 3 API routes verified returning correct status codes (200/400/503) with proper error handling
- Mobile-responsive design verified (no horizontal overflow at 390px width)
- Full SEO metadata verified in rendered HTML head
- JSON-LD structured data verified
- sitemap.xml, robots.txt, manifest.webmanifest all valid
- Lint clean (zero errors/warnings)
- .env removed from git tracking, properly gitignored
- README.md and LAUNCH_CHECKLIST.md created
- Ready for git push to https://github.com/consorcioalfa7/worknexa.git
