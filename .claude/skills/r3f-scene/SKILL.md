---
name: r3f-scene
description: Conventions and performance rules for the widget-3d React Three Fiber scene — camera rig, shaders, lights, instancing, picking, lite/reduced-motion modes. Use before changing anything under src/scene/ or debugging rendering, frame rate or hover/selection.
---

# Working on the 3D scene

## Mental model
- `rig.p` (0…LAST_ENV, fractional) is the camera's progress; `rig.target` is where it is heading.
  Wheel / drag / keys move `target`; CameraRig eases `p` toward it and snaps to the nearest integer after 700 ms idle.
- CameraRig owns: camera transform, fog colour, env change detection, lazy `markBuilt`, hover raycast, HUD.
- `rig.clock` is the scene time (frozen under reduced motion). Use it for every animation. Shaders reference the
  shared `TIME` / `CAM_POS` uniforms from `scene/uniforms.ts` (CameraRig writes them each frame):
  `useMemo(() => ({ uTime: TIME, ... }), [])`, passed as `<shaderMaterial args={[{ uniforms, vertexShader, fragmentShader }]} />`.
  Never use the `uniforms` prop: R3F copies each uniform object, which breaks the sharing and freezes animation.
- GuideBot (W-01) is placed in camera space each frame from `cam.matrixWorld`; its hit sphere is registered with
  `registry.setBotHit` and picked before the env objects. Tour timing lives in `rig.tour*`, ticked by CameraRig.
- React Compiler lint rules are on: never mutate props or hook-returned values in `useFrame`. Mutate refs,
  `state.camera` / `state.scene`, module-level objects, or the store instead.

## Rules
- No React state updates inside `useFrame` except on change or throttled. Read store with `useUniverse.getState()`.
- Allocate nothing per frame: reuse vectors (module-level or `useMemo`).
- Many identical meshes → `instancedMesh` (see `CubeField`, `ProductLab` orbit, `Portal` crown).
- Geometries/materials in `useMemo`; dispose manually created ones in an effect cleanup (see `FacetedObject`).
- Selectable objects use WORLD coordinates (`base` is used for camera framing). Don't nest them in offset groups.
- Picking ignores `visible`; the hit sphere uses `<meshBasicMaterial visible={false} />` on purpose.
- Additive glows: `transparent`, `depthWrite={false}`, `AdditiveBlending`.
- Lights: `lit()` for hemisphere/directional, `pointLit()` for point lights. Tune `LIGHT_SCALE`/`POINT_SCALE`, not individual lights.
- Quality: `rig.lite` (width < 768 or coarse pointer) lowers counts; `PerformanceMonitor` lowers dpr down to 0.75.

## Budgets (desktop / lite)
Draw calls < 150 / 90 · triangles < 400k / 150k · 60 fps on a mid laptop, 30+ on a mid phone ·
3D chunk loaded after first paint (dynamic import, `ssr: false`).

## Debug
- Visual check: build + start, then `npm run screenshot -- screenshots` and look at the PNGs.
- Frame stats: temporarily add drei `<Stats />` inside the Canvas (remove before commit).
