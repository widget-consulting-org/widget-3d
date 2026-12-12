# widget-3d — Widget Consulting immersive site

Next.js 16 (App Router) + React 19.3 + React Three Fiber 9 + three r187 + Zustand 5 + Zod 4. TypeScript 7 (strict), ESLint 10.
A camera flies down a corridor through 9 stations (EnvId 0–8); each station is an "environment".

## Commands
- `npm run dev` — local dev on :3000
- `npm run check` — typecheck + lint + unit tests (run before saying work is done)
- `npm run build` — production build (also type-checks)
- `npm run test:e2e` — Playwright smoke tests (builds and starts the server itself)
- `npm run screenshot -- <outDir>` — screenshots of the 3D scene; needs a running server

## Architecture rules
- **Content** lives only in `src/content/*.ts`. Scene and UI code never hard-code copy.
- **Two kinds of state.** `src/store/rig.ts` = mutable per-frame data (camera progress, pointer, drag), read in `useFrame`.
  `src/store/useUniverse.ts` = Zustand state the HTML overlay shows (env, sel, hover, kbId, hud, sound).
  Never call `setState` every frame: throttle it (see the HUD in CameraRig) or set only on change.
- **Actions** (`go`, `select`, `back`, `toggleSound`) are in `src/input/actions.ts`; UI and input both call them.
- **Selectable objects** wrap their visual in `<InteractiveObject>` (or use `<FacetedObject>`), placed in WORLD
  coordinates. They register a hit sphere in `scene/registry.ts`; CameraRig raycasts only the current env.
- **Environments** mount lazily through `<LazyEnv>` and hide when |p − index| ≥ 1.7.
- **Lights**: use `lit()` / `pointLit()` from `scene/utils/lights.ts` (three is physically based since r155).
- Every motion must respect `rig.reduce` (prefers-reduced-motion); heavy counts must respect `rig.lite`.
- Shaders are GLSL strings in `src/scene/shaders/*.ts` with the `/* glsl */` tag.
- The HTML overlay must keep working without WebGL (`noGL` → `rig.ready === false` → `go()` switches env directly).

## Placeholders still to fill before launch
Work case studies (`src/content/work.ts`, `sample: true`), Edulink status (`product.ts`),
`NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_LINKEDIN_URL`, Resend env vars (see `.env.example`).

## Toolchain notes
- **TypeScript 7 runs beside the TS 6 API.** `typescript` in package.json is an alias to `@typescript/typescript6`
  (typescript-eslint and Next.js need the TS 6 API; TS 7.0 ships none). `@typescript/native` is TS 7: `npx tsc` = 7.x,
  `npx tsc6` = 6.x. Drop the alias once typescript-eslint supports TS 7.1+.
- **React Compiler lint rules are on** (`react-hooks/immutability`, `use-memo`, `set-state-in-effect`). In R3F code never
  mutate hook-returned values or props in `useFrame`: use refs, the frame `state` (`state.camera`), module-level objects
  (`scene/uniforms.ts`, CameraRig scratch, AICore network cache) or the store.
- Shader time and camera uniforms are the shared `TIME` / `CAM_POS` in `scene/uniforms.ts`, written by CameraRig.
