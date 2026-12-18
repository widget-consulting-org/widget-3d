/**
 * Visual check of the 3D scene in headless Chromium (SwiftShader WebGL).
 * Usage: npm run build && npm start, then: npm run screenshot -- [outDir] [baseUrl]
 * Prints console errors/warnings as JSON; writes home/home-full (the classic page), then s0/s2/s5/s8/s9/sel.png.
 */
import { mkdirSync } from 'node:fs';
import { chromium } from '@playwright/test';
const out = process.argv[2] ?? 'screenshots';
const base = process.argv[3] ?? 'http://localhost:3000';
mkdirSync(out, { recursive: true });
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
const errs = [];
p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.type() + ': ' + m.text()); });
p.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
await p.goto(base + '/');
await p.waitForTimeout(4000);
await p.screenshot({ path: `${out}/home.png` });
await p.screenshot({ path: `${out}/home-full.png`, fullPage: true });
await p.goto(base + '/explore');
await p.waitForTimeout(4000);
await p.screenshot({ path: `${out}/s0.png` });
for (const [name, nav] of [['s2', 'INTELLIGENCE'], ['s5', 'PRODUCT'], ['s8', 'CONTACT'], ['s9', 'SKY']]) {
  await p.getByRole('button', { name: nav, exact: true }).click();
  await p.waitForTimeout(7000);
  await p.screenshot({ path: `${out}/${name}.png` });
}
await p.getByRole('button', { name: 'EXPERTISE', exact: true }).click();
await p.waitForTimeout(7000);
await p.getByRole('button', { name: 'Frontend Architecture' }).click();
await p.waitForTimeout(3000);
await p.screenshot({ path: `${out}/sel.png` });
console.log(JSON.stringify(errs.slice(0, 15), null, 1));
await b.close();
