# TODO — widget-3d

Updated 2026-12-18. The site now has a classic home page (`/`) with a 3D hero, the full 3D universe (`/explore`),
legal pages, sitemap, robots and a share image. What's left is mostly real information, launch setup and growth.

Priority: **P0** before launch · **P1** soon after launch · **P2** later · **Tech** maintenance.

## Waiting on information (blocks launch)
These need facts only the company has. Each one shows as a `[BRACKETED PLACEHOLDER]` on the live pages until filled.
- [ ] **Legal notice** (`src/content/legal.ts`): legal form and share capital, street address, RNE identifier, matricule fiscal, publication director (name, role).
- [ ] **Hosting**: provider name, address and website; hosting country; how long it keeps access logs.
- [ ] **Email**: how long contact emails are kept; which provider hosts the mailbox.
- [ ] **Edulink status** (`src/content/product.ts`): its planning README says "awaiting approval" but code exists. Write the real status.
- [ ] **GEM consent** to be named in `src/content/work.ts`. Without a yes, anonymise it like Batima's client.
- [ ] **Lawyer review** of `/legal` and `/privacy` (Tunisian law 2004-63; GDPR for EU visitors).

## P0 — Launch setup
- [ ] Decide the domain: replace `widget-consulting.com` or live elsewhere? Then map redirects from the current site's URLs (`/fr`, `/en`, `/admin`).
- [ ] Hosting with preview deployments (Vercel, or the VPS with Docker like the other projects).
- [ ] Production env vars: `NEXT_PUBLIC_SITE_URL` (sitemap, robots, share image), `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_LINKEDIN_URL`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`.
- [ ] Verify the sender domain in Resend, then send a real test message from production and check it arrives.
- [ ] Security headers in `next.config.ts`: CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`.
- [ ] CI: there is no `.github/` yet. Run `npm run check`, `npm run build` and the Playwright suite on every push to master.
- [ ] Error monitoring (Sentry or similar) and an uptime check.

## P0 — Content and trust
- [ ] **Team / founder** section: at least one named person with a role and a photo or avatar.
- [ ] **Case study visuals**: one screenshot or short video per project (home Work section and 3D panel are text only).
- [ ] **Products**: Batima ERP, GEM ERP and Bon Plan Mariage are not presented as products. Decide which are products and which are client work.
- [ ] **Partners**: Smacode (text in `../Widget/dictionaries/en.ts` → `partners`).
- [ ] **Contact form**: add phone / WhatsApp (`+216 52 249 049`), a "Subject" choice (quote, demo, partnership) and the reply time ("We reply within one business day"), like the current site.

## P0 — Search and sharing
- [ ] Better `<title>`: "Widget Consulting — Digital universe" says nothing about the services. Put the trade and the city in it.
- [ ] Per-page share titles: every page shares the title "Widget Consulting" (root `openGraph`), including `/legal` and `/privacy`.
- [ ] Canonical URL on `/` (only `/explore`, `/legal` and `/privacy` have one).
- [ ] `/explore` repeats the home content in its hidden text layer: point its canonical to `/` or mark it `noindex`, so search engines don't see duplicate pages.
- [ ] JSON-LD `Organization` (name, logo, URL, email, address, LinkedIn); the current site has one in `app/[lang]/layout.tsx`.
- [ ] `app/not-found.tsx`: a branded 404 page with the site header and footer.
- [ ] Favicon set: `apple-icon.png` and `manifest.ts` (only `icon.svg` exists).
- [ ] Share image: "WIDGET CONSULTING" appears twice (logo and bottom line); shorten the bottom line to "SFAX, TUNISIA".

## P1 — Languages
- [ ] French version (most clients are French-speaking; the current site is FR/EN). next-intl with `/fr` and `/en`, `hreflang`, one sitemap entry per language.
- [ ] W-01 lines in French and a French voice for `speechSynthesis`.
- [ ] Legal pages in French.
- [ ] Arabic (RTL) later, matching Edulink.

## P1 — Performance and accessibility
- [ ] Lighthouse CI: LCP < 2.5 s, CLS < 0.1, accessibility ≥ 95, on `/` and `/explore`.
- [ ] Home hero on slow or low-end devices: skip the 3D chunk when `navigator.connection.saveData` is on or the device is weak, and show a static image instead.
- [ ] Measure fps on a mid-range Android phone; tune `rig.lite`.
- [ ] Loading state while the 3D chunk downloads (hero and `/explore`).
- [ ] Tune light levels on real GPUs (`scene/utils/lights.ts`).
- [ ] Full keyboard and screen-reader pass (NVDA / VoiceOver) on the home page, the legal pages and the contact form.
- [ ] Legal links inside `/explore`: today only the privacy link under the contact form; add both to the HUD footer.

## P1 — Measurement
- [ ] Analytics (Plausible, no cookies): visits, contact sent, "Explore in 3D" clicks, stations reached in `/explore`. Update `/privacy` when it is added.
- [ ] Google Search Console and Bing Webmaster: verify the domain, submit the sitemap.
- [ ] LinkedIn Insight tag only if ads are planned (it sets cookies: needs a consent banner and a privacy update).

## P2 — Growth
- [ ] One page per case study (`/work/batima-erp`…) with visuals, better for search than a panel; link it from the home Work section and the 3D panel.
- [ ] Deep links into the universe (`/explore?at=work&item=w0`) that open the right station and panel.
- [ ] Services / offers: how an engagement works (audit, fixed-price project, maintenance), as in `../batima-offre-base.md` and `../nebras-offre-maintenance.md`.
- [ ] Testimonials once clients agree to be quoted, with name and role.
- [ ] Blog or "notes" (AI, ERP, Next.js) to rank on search.
- [ ] Book-a-call link (Calendly / Microsoft Bookings).
- [ ] Back office or CMS for case studies and texts (the current site has `/admin` with `content.json`).
- [ ] Optional bloom post-processing in `/explore`, only if the frame budget allows.

## Tech
- [ ] Move the error messages hard-coded in `app/api/contact/route.ts` into `src/content/contact.ts` (project rule: no copy in code).
- [ ] Shared rate limiter (Upstash or Redis) if more than one server instance runs; the current one is in memory.
- [ ] Footer year is computed at build time (`src/content/home.ts`): it goes stale until the next build. Rebuild every January, or compute it at request time.
- [ ] Drop the `typescript` → `@typescript/typescript6` alias once typescript-eslint supports TS 7.1 (see CLAUDE.md).
- [ ] `THREE.Clock` deprecation warning comes from inside R3F: upgrade `@react-three/fiber` when a release fixes it.
- [ ] `scripts/screenshot.mjs`: full-page captures of `/` repeat the WebGL hero; capture the home page section by section instead.
- [ ] Unit test that every home section's `env` has items and every station item appears on the home page.

## Done
- [x] Real case studies (Batima ERP, GEM ERP, Football Intelligence Lab).
- [x] Classic home page (`/`) with 3D hero; full universe at `/explore`; About section with company text.
- [x] Shared contact form, copy in `src/content/contact.ts`, privacy note under it.
- [x] Legal notice (`/legal`) and privacy policy (`/privacy`), linked from the footer.
- [x] Copyright line in the footer.
- [x] Sitemap, robots, Open Graph and X share image.
