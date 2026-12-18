# Roadmap

Status: ✅ done · 🟡 in progress or needs input · ⬜ not started

## Phase 0 — Setup ✅
- ✅ Next.js 16 + TypeScript 7, ESLint 10, Prettier, Vitest 5, Playwright (all latest as of 2026-12-12)
- ✅ Design tokens and fonts
- ⬜ Vercel project + preview deployments

## Phase 1 — World foundation ✅
- ✅ Canvas, lights, fog; grid shader, line work, instanced cube field, particle shader, energy core
- ✅ CameraRig: 10 stations (open sky at the end), eased travel, snapping, arcs, fog colour per station
- ✅ Wheel / drag / touch / keyboard navigation; Zustand store + rig

## Phase 2 — HTML layer ✅
- ✅ Header and nav, hero, captions, object rail, HUD and progress, hover label
- ✅ Keyboard focus and screen-reader labels; text version for SEO

## Phase 3 — Environments ✅
- ✅ InteractiveObject (hover, focus, select, camera framing) + detail panel
- ✅ Expertise, AI core, constructions, method gates, product lab, constellation, monoliths, portal
- ✅ Lazy mounting per station
- ✅ W-01 guide robot: speech bubble, voice (speechSynthesis), tips, guided tour
- ⬜ Pick and test voices per browser; French lines if the site goes bilingual
- ⬜ Tune light levels on real GPUs (`scene/utils/lights.ts`)

## Phase 4 — Contact 🟡
- ✅ `/api/contact`: Zod validation, honeypot, in-memory rate limit, Resend
- 🟡 Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (verified sender domain)
- 🟡 Set `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_LINKEDIN_URL`
- ⬜ Use a shared rate limiter (Upstash) if there is more than one instance

## Phase 5 — Sound and polish 🟡
- ✅ Drone, wind, UI tones
- ⬜ Optional bloom (`@react-three/postprocessing`), only if the frame budget allows
- ⬜ Intro loading state while the 3D chunk downloads

## Phase 6 — Performance and accessibility 🟡
- ✅ Lite mode, adaptive dpr, reduced motion, no-WebGL fallback, context-loss handling
- ⬜ Lighthouse CI (LCP < 2.5 s, CLS < 0.1) and measured fps on a mid-range phone
- ✅ Open Graph image (`app/opengraph-image.tsx`)

## Phase 7 — Content and launch 🟡
- ✅ Replace the 3 sample case studies with real ones (`src/content/work.ts`)
- 🟡 Edulink status and launch details (`src/content/product.ts`)
- ✅ Sitemap and robots
- ⬜ Analytics (Plausible), domain

## Phase 8 — Classic home page ✅
- ✅ `/` = classic scrolling page with the 3D entrance as its hero; full universe moved to `/explore`
- ✅ Shared contact form (copy in `src/content/contact.ts`)

## Later
- CMS (Sanity / Payload) for case studies
- FR / AR versions with next-intl (RTL for Arabic)
- Shareable routes such as `/work/[slug]` that deep-link to a station and object
