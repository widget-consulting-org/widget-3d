---
name: verify-site
description: Verify a change to widget-3d end to end — typecheck, lint, unit tests, production build, Playwright smoke tests and screenshots of the 3D scene. Use before reporting any change as done.
---

# Verify the site

Run in order and stop at the first failure (report it with the output):

1. `npm run check` — typecheck, lint, unit tests.
2. `npm run build`.
3. Start the server in the background: `node node_modules/next/dist/bin/next start -p 3100` (not `npm start`/`npx`:
   their wrapper PID is not the server's, and killing it leaves the server running on the port with a stale build).
   Remember its PID and stop only that process.
4. `BASE_URL=http://localhost:3100 npx playwright test --project=desktop --reporter=line` (add `--project=mobile` for layout changes).
   First run on a machine needs `npx playwright install chromium`.
5. `npm run screenshot -- <scratch dir> http://localhost:3100` and READ the PNGs (`home.png` = classic page hero, then the
   `/explore` stations). For home page changes also screenshot each section (scroll to its id). Check: scene not black, objects visible,
   overlay text not cut off or overlapping, panel on the right (desktop). The script prints console
   errors as JSON: anything besides the `THREE.Clock` deprecation warning (from inside R3F) is a problem.
6. For changes to an environment, also screenshot that station (navigate with its nav button name).
7. Stop the server you started.

Say what you verified and what you did not (e.g. real GPU performance and sound can't be checked headless).
