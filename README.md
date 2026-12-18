# Widget Consulting — Digital universe

An immersive 3D website. You fly a camera through ten stations
(Entrance → Expertise → Intelligence → Work → Method → Product → Stack → Principles → Contact → Open sky).
Each station holds objects you can select to read about them. W-01, an AI guide robot, flies beside you,
talks (speech bubble and voice) and can run a guided tour of every station.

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
Enter selects · Escape returns · the nav bar jumps directly · GUIDED TOUR (or Enter at the entrance)
starts the tour; any wheel or swipe stops it · tap W-01 for tips.

## Project structure
```
app/
  layout.tsx            fonts (Space Grotesk, JetBrains Mono), metadata
  page.tsx              classic home page: 3D hero + sections (src/ui/home/)
  explore/page.tsx      the full 3D universe: <Universe/> + server-rendered text version
  api/contact/route.ts  validation, honeypot, rate limit, Resend
src/
  content/              ALL copy, typed (one file per station + environments.ts)
  store/                useUniverse (Zustand, UI) · rig (mutable per-frame state)
  guide/                W-01 speech: bubble text, voice, talk sfx
  input/                actions (go/select/back, guided tour) · useNavigation (wheel/drag/keys)
  lib/                  audio engine · contact schema · rate limit · device checks · math
  scene/
    Experience.tsx      <Canvas>, lights, fog, adaptive dpr
    CameraRig.tsx       flight path, focus on selection, parallax, hover raycast, HUD
    registry.ts         selectable objects + picker
    world/              grid, line work, cube field, particles, energy core
    GuideBot.tsx        W-01, the guide robot
    environments/       the 9 environment stations (incl. open sky) + LazyEnv
    objects/            InteractiveObject, FacetedObject, glow/segment primitives
    shaders/            GLSL
    utils/              stations, clearance, world generation, lights, colours
  ui/                   3D overlay: header, hero, captions, rail, panels, HUD, fallback · ContactForm (shared)
  ui/home/              classic home page: Home (sections, header, footer) · HeroScene (3D hero)
  styles/               tokens.css, globals.css, home.css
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
