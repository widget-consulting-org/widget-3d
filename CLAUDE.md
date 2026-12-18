# widget-3d — Widget Consulting site

Two routes. `/` is the classic company page (`src/ui/home/`): sections rendered on the server from `src/content/`,
under a hero that shows the 3D entrance (`<Experience hero />`: pointer parallax only, no speech, no wheel/touch capture,
paused when scrolled away). `/explore` is the full 3D universe described below.

Next.js 16 (App Router) + React 19.3 + React Three Fiber 9 + three r187 + Zustand 5 + Zod 4. TypeScript 7 (strict), ESLint 10.
A camera flies down a corridor through 10 stations (EnvId 0–9; 8 = contact, 9 = open sky); each station is an "environment".
W-01, the AI guide robot (`scene/GuideBot.tsx`), flies beside the camera, speaks through `guide/speech.ts`
(bubble + speechSynthesis) and runs the guided tour (`startTour`/`tourStep` in `input/actions.ts`, ticked by CameraRig).

## Commands
- `npm run dev` — local dev on :3000
- `npm run check` — typecheck + lint + unit tests (run before saying work is done)
- `npm run build` — production build (also type-checks)
- `npm run test:e2e` — Playwright smoke tests (builds and starts the server itself; `BASE_URL=http://localhost:3100` to use
  another port when :3000 is taken by `next dev`)
- `npm run screenshot -- <outDir>` — screenshots of the 3D scene; needs a running server

## Architecture rules
- **Content** lives only in `src/content/*.ts` (W-01's lines in `guide.ts`, home page words in `home.ts`, contact form in
  `contact.ts`). Scene and UI code never hard-code copy. Station items feed both the 3D universe and the home sections.
- **Two kinds of state.** `src/store/rig.ts` = mutable per-frame data (camera progress, pointer, drag), read in `useFrame`.
  `src/store/useUniverse.ts` = Zustand state the HTML overlay shows (env, sel, hover, kbId, hud, sound).
  Never call `setState` every frame: throttle it (see the HUD in CameraRig) or set only on change.
- **Actions** (`go`, `select`, `back`, `toggleSound`, `startTour`, `stopTour`, `toggleTour`) are in `src/input/actions.ts`; UI and input both call them.
- **Selectable objects** wrap their visual in `<InteractiveObject>` (or use `<FacetedObject>`), placed in WORLD
  coordinates. They register a hit sphere in `scene/registry.ts`; CameraRig raycasts only the current env.
- **Environments** mount lazily through `<LazyEnv>` and hide when |p − index| ≥ 1.7.
- **Lights**: use `lit()` / `pointLit()` from `scene/utils/lights.ts` (three is physically based since r155).
- Every motion must respect `rig.reduce` (prefers-reduced-motion); heavy counts must respect `rig.lite`.
- Shaders are GLSL strings in `src/scene/shaders/*.ts` with the `/* glsl */` tag. Pass shared uniforms through
  `args={[{ uniforms, vertexShader, fragmentShader }]}`, never the `uniforms` prop (R3F copies each uniform there,
  so `TIME`/`SKY` stop updating).
- The HTML overlay must keep working without WebGL (`noGL` → `rig.ready === false` → `go()` switches env directly).

## Placeholders still to fill before launch
Edulink status (`product.ts`), company and host details in `legal.ts` (then a lawyer's review),
`NEXT_PUBLIC_SITE_URL` (sitemap, robots, share image URLs), `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_LINKEDIN_URL`, Resend env vars (see `.env.example`).

## Toolchain notes
- **TypeScript 7 runs beside the TS 6 API.** `typescript` in package.json is an alias to `@typescript/typescript6`
  (typescript-eslint and Next.js need the TS 6 API; TS 7.0 ships none). `@typescript/native` is TS 7: `npx tsc` = 7.x,
  `npx tsc6` = 6.x. Drop the alias once typescript-eslint supports TS 7.1+.
- **React Compiler lint rules are on** (`react-hooks/immutability`, `use-memo`, `set-state-in-effect`). In R3F code never
  mutate hook-returned values or props in `useFrame`: use refs, the frame `state` (`state.camera`), module-level objects
  (`scene/uniforms.ts`, CameraRig scratch, AICore network cache) or the store.
- Shader time and camera uniforms are the shared `TIME` / `CAM_POS` in `scene/uniforms.ts`, written by CameraRig.
