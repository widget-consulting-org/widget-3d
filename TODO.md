# TODO — from demo to professional company site

Audit of 2026-12-18. The 3D experience is done. What's missing is mostly what visitors and Google expect from a company site: who Widget Consulting is, how to reach it, legal pages and search basics.
The current site (`../Widget`) already has several of these items (contact details, FR/EN, sitemap, OG image), so they can be ported from there.

Priority: **P0** before launch · **P1** soon after launch · **P2** later.

## P0 — Company identity and trust
- [ ] **About Widget Consulting**: who we are, where (Sfax, Tunisia · worldwide), the two trades (product publisher and service provider), sectors (construction, industry, weddings and events, retail and marketplaces, business services). Text exists in `../Widget/dictionaries/en.ts` → `about`. Add it to a station or to the text layer.
- [ ] **Team / founder**: at least one named person with a role and photo or avatar. A studio without a face is hard to trust.
- [ ] **Products list**: Edulink has a station, but Batima ERP, GEM ERP and Bon Plan Mariage only appear as case studies or not at all. Decide which ones are products and which are client work.
- [ ] **Edulink status** (`src/content/product.ts`, still `[ADD CURRENT STATUS AND LAUNCH DETAILS]`). The Edulink planning README says "PLANNING — awaiting approval", but code already exists: write the real status.
- [ ] **Client consent** to be named: GEM is named in `work.ts`. Get a yes, or anonymise it like Batima's client.
- [ ] **Case study visuals**: one screenshot or short video per project (the detail panel is text only).
- [ ] **Partners**: Smacode (from `../Widget/dictionaries/en.ts` → `partners`).

## P0 — Contact
- [ ] Set `NEXT_PUBLIC_CONTACT_EMAIL` (current site uses `contact@widget-consulting.com`) and `NEXT_PUBLIC_LINKEDIN_URL`.
- [ ] Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` with a verified sender domain. Until then the form answers 503.
- [ ] Send a real test message from production and check that it arrives.
- [ ] Add phone / WhatsApp (current site: `+216 52 249 049`) and a "Subject" choice (quote, demo, partnership) like the current form.
- [ ] Show the expected reply time ("We reply within one business day").
- [x] Move the hard-coded form messages into `src/content/contact.ts`.

## P0 — Legal
- [x] **Legal notice page** (`/legal`, text in `src/content/legal.ts`).
- [ ] Fill its placeholders: legal form and capital, street address, RNE identifier, matricule fiscal, publication director, hosting provider.
- [x] **Privacy policy page** (`/privacy`): matches the code (no cookies, no storage, Resend, IP in memory 10 min).
- [ ] Fill its placeholders: email retention period, mailbox provider, host log retention, hosting country.
- [ ] Have a lawyer review both pages (Tunisian law 2004-63; GDPR for EU visitors).
- [x] Links to both in the footer, and to the privacy policy under the contact form.
- [ ] Copyright line ("© 2026 Widget Consulting").
- [ ] Cookie banner only if analytics sets cookies (Plausible does not → no banner needed).

## P0 — Search and sharing
- [ ] `app/sitemap.ts` and `app/robots.ts` (copy from `../Widget/app/`).
- [ ] `app/opengraph-image.tsx`: a branded 1200×630 preview for LinkedIn / WhatsApp shares.
- [ ] Set `NEXT_PUBLIC_SITE_URL` in production (`metadataBase` falls back to localhost).
- [ ] Better `<title>`: "Widget Consulting — Digital universe" says nothing about the services. Put the trade and the city in it.
- [ ] JSON-LD `Organization` (name, logo, URL, email, address, LinkedIn).
- [ ] Canonical URL, and `hreflang` once there are several languages.
- [ ] `app/not-found.tsx`: a branded 404 page.
- [ ] Favicon set: `apple-icon.png`, `manifest.ts` (only `icon.svg` exists).

## P0 — Launch and hosting
- [ ] Domain: decide whether this site replaces `widget-consulting.com` or lives elsewhere, then plan the redirects from the old URLs.
- [ ] Hosting and preview deployments (Vercel, or the VPS with Docker like the other projects).
- [ ] Security headers in `next.config.ts` (CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).
- [ ] Shared rate limiter (Upstash or Redis) if more than one instance runs; the current one is in memory.
- [ ] Error monitoring (Sentry or similar) and uptime check.

## P1 — Languages
- [ ] French version (the current site is FR/EN; most clients are French-speaking). Use next-intl with `/fr` and `/en`.
- [ ] W-01 lines in French and a French voice for `speechSynthesis`.
- [ ] Arabic (RTL) later, matching Edulink.

## P1 — Performance and accessibility
- [ ] Lighthouse CI: LCP < 2.5 s, CLS < 0.1, accessibility ≥ 95.
- [ ] Measure fps on a mid-range Android phone; tune `rig.lite`.
- [ ] Loading state while the 3D chunk downloads.
- [ ] Tune light levels on real GPUs (`scene/utils/lights.ts`).
- [ ] Full keyboard and screen-reader pass (NVDA / VoiceOver) on the text layer and the contact form.
- [x] Classic home page (`/`) with about, services, work, product, method, contact; 3D universe at `/explore`.

## P1 — Measurement
- [ ] Analytics (Plausible): visits, stations reached, tour started, contact sent.
- [ ] Google Search Console + Bing Webmaster: submit the sitemap.
- [ ] LinkedIn Insight tag only if ads are planned (needs a cookie banner then).

## P2 — Growth
- [ ] Shareable deep links (`/work/batima-erp`) that open the right station and panel.
- [ ] One full page per case study (better for SEO than a 3D panel).
- [ ] Testimonials once clients agree to be quoted, with name and role.
- [ ] Services / offers with how an engagement works (audit, fixed-price project, maintenance), as in `../batima-offre-base.md` and `../nebras-offre-maintenance.md`.
- [ ] Blog or "notes" section (articles on AI, ERP, Next.js) to rank on search.
- [ ] Back office or CMS for case studies and texts (the current site has `/admin` with `content.json`).
- [ ] Book-a-call link (Calendly / Microsoft Bookings).
- [ ] Optional bloom post-processing, only if the frame budget allows.
