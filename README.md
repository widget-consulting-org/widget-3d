# Widget Consulting — Digital universe

An immersive 3D website. You fly a camera through nine stations
(Entrance → Expertise → Intelligence → Work → Method → Product → Stack → Principles → Contact).
Each station holds objects you can select to read about them.

## Stack
| Concern | Choice |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack), React 19.3, TypeScript 7 |
| 3D | three.js r187, @react-three/fiber 9, @react-three/drei 10 |
| State | Zustand 5 (UI state) + a mutable `rig` object (per-frame state) |
| Shaders | GLSL strings in `src/scene/shaders` |
| Sound | Web Audio API, generated in code (no audio files) |
| Contact | Route handler + Zod 4 + Resend 6 |
| Tests / lint | Vitest 5, Playwright 1.66, ESLint 10 (eslint-config-next 16, React Compiler rules) |

## Getting started
```bash
npm install
cp .env.example .env.local   # fill in to enable the contact form and links
npm run dev                  # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run check` | typecheck + lint + unit tests |
| `npm run build` / `npm start` | production build / server |
| `npm run test:e2e` | Playwright smoke tests (desktop + mobile) |
| `npm run screenshot -- <dir>` | screenshots of several stations (server must be running) |

## Controls
Wheel, drag or swipe to travel · arrow keys ↑/↓ move between stations, ←/→ focus objects ·
Enter selects · Escape returns · the nav bar jumps directly.

## Project structure
```
app/
  layout.tsx            fonts (Space Grotesk, JetBrains Mono), metadata
  page.tsx              <Universe/> + server-rendered text version
  api/contact/route.ts  validation, honeypot, rate limit, Resend
src/
  content/              ALL copy, typed (one file per station + environments.ts)
  store/                useUniverse (Zustand, UI) · rig (mutable per-frame state)
  input/                actions (go/select/back) · useNavigation (wheel/drag/keys)
  lib/                  audio engine · contact schema · rate limit · device checks · math
  scene/
    Experience.tsx      <Canvas>, lights, fog, adaptive dpr
    CameraRig.tsx       flight path, focus on selection, parallax, hover raycast, HUD
    registry.ts         selectable objects + picker
    world/              grid, line work, cube field, particles, energy core
    environments/       the 8 stations + LazyEnv
    objects/            InteractiveObject, FacetedObject, glow/segment primitives
    shaders/            GLSL
    utils/              stations, clearance, world generation, lights, colours
  ui/                   overlay: header, hero, captions, rail, panels, HUD, fallback
  styles/               tokens.css, globals.css
tests/unit, tests/e2e   Vitest, Playwright
scripts/screenshot.mjs  headless visual check
.claude/skills/         Claude Code project skills (see below)
```

## Claude Code skills (in `.claude/skills`)
- **edit-content**: where each piece of copy lives, and the rules for placeholders.
- **add-environment**: the checklist for adding or reordering a station.
- **r3f-scene**: scene conventions, performance budgets, debugging.
- **verify-site**: check → build → e2e → screenshots before reporting a change as done.

See [docs/ROADMAP.md](docs/ROADMAP.md) for what's done and what's next.
