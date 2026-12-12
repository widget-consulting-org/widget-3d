---
name: add-environment
description: Add, remove or reorder a 3D environment (a station on the camera path) in widget-3d. Use when asked for a new section/scene/world/station, or to change the order of sections.
---

# Add an environment

An environment = content items + camera station + 3D component + nav entry. Touch ALL of these, in this order:

1. **Meta** — `src/content/environments.ts`: add an `EnvMeta` (nav label, kicker `NN / NAME`, title, hint, accent).
   Renumber the `kicker` prefixes and ids of later stations if you insert in the middle.
2. **Items** — new `src/content/<name>.ts` with `defineItems(env, '<unique one-letter prefix>', rows, map)`;
   register it in `CONTENT` in `src/content/index.ts`. Keep ids unique (a unit test checks).
3. **Types** — widen `EnvId` in `src/content/types.ts` if the count grows.
4. **Station** — `src/scene/utils/stations.ts`:
   - add `{ p, l }` to `computeStations` (≈120 units further along −Z than the previous one);
   - add a fog colour to `FOG_COLORS`; optionally an arc in `arcOffset`.
   - the portal must stay last; `LAST_ENV` updates itself from `ENVIRONMENTS.length`.
5. **Clearance** — add a `z` band to `isClear()` in `scene/utils/clearance.ts` so cubes and line work
   do not spawn inside the new scene.
6. **Component** — `src/scene/environments/<Name>.tsx`. Pattern:
   - `const { portrait, lite, stations } = useLayout();` and `const cx = stations[i].p[0];`
   - geometries in `useMemo`; selectable things via `<FacetedObject item geometry edge r position>`
     or `<InteractiveObject item r material position>` around custom meshes, in WORLD coordinates;
   - per-frame animation in `useFrame`, early-return when `Math.abs(rig.p - i) >= 1.7`, scale motion by `rig.reduce ? 0 : 1`;
   - lights through `pointLit()`.
7. **Register** — add it to `ENV_COMPONENTS` in `src/scene/environments/index.tsx` at its index.
8. **Caption** — `EnvCaption` shows captions for envs 1…LAST_ENV−1 automatically; check `sound.sfx('env', n)`
   has a note for the new index in `src/lib/audio.ts`.
9. Run the `verify-site` skill (check + build + screenshot of the new station).
