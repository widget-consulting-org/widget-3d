import { rng } from '@/lib/math';
import { isClear } from './clearance';

export interface CubeSpec {
  x: number;
  y: number;
  z: number;
  s: number;
  ph: number;
  rx: number;
  ry: number;
  sp: number;
}

export interface World {
  /** Line segments (pairs of xyz) for the architectural line work. */
  lines: Float32Array;
  cubes: CubeSpec[];
  /** Per-cube grey value for the instanced colour attribute. */
  shades: number[];
  /** Number of regular cubes; the rest are glowing accent cubes. */
  cubeCount: number;
}

const cache = new Map<boolean, World>();

/** Deterministic world layout (same seeds as the prototype). Cached per quality level. */
export function generateWorld(lite: boolean): World {
  const hit = cache.get(lite);
  if (hit) return hit;
  const lines: number[] = [];

  const r1 = rng(21);
  const nLines = lite ? 240 : 620;
  for (let i = 0; i < nLines; i++) {
    const side = r1() < 0.5 ? -1 : 1;
    const x = side * (14 + r1() * 62);
    const y = -8 + r1() * 52;
    const z = 60 - r1() * 1200;
    const ax = Math.floor(r1() * 3);
    const len = 6 + r1() * 34;
    let x2 = x;
    let y2 = y;
    let z2 = z;
    if (ax === 0) x2 = x + side * len * 0.5;
    else if (ax === 1) y2 = y + len * 0.7;
    else z2 = z - len;
    if (!isClear(x, y, z) || !isClear(x2, y2, z2)) continue;
    lines.push(x, y, z, x2, y2, z2);
    if (r1() < 0.6) {
      const l2 = 4 + r1() * 18;
      if (ax === 2) lines.push(x2, y2, z2, x2, y2 + l2, z2);
      else lines.push(x2, y2, z2, x2, y2, z2 - l2);
    }
  }

  const r2 = rng(7);
  const n = lite ? 360 : 1100;
  const ng = Math.round(n * 0.08);
  const cubes: CubeSpec[] = [];
  const shades: number[] = [];
  for (let i = 0; i < n + ng; i++) {
    let x = 0;
    let y = 0;
    let z = 0;
    let k = 0;
    do {
      x = (r2() * 2 - 1) * 62;
      y = -6 + Math.pow(r2(), 1.5) * 50;
      z = 70 - r2() * 1220;
      k++;
    } while (!isClear(x, y, z) && k < 40);
    const s = i < n ? 1.5 + Math.pow(r2(), 1.9) * 5.6 : 0.7 + r2() * 1.8;
    cubes.push({ x, y, z, s, ph: r2() * 6.28, rx: (r2() - 0.5) * 0.2, ry: (r2() - 0.5) * 0.7, sp: 0.3 + r2() * 0.6 });
    if (i < n) {
      shades.push(0.26 + r2() * 0.4);
      if (r2() < 0.2) lines.push(x, y, z, x, -8, z);
    }
  }

  const world = { lines: new Float32Array(lines), cubes, shades, cubeCount: n };
  cache.set(lite, world);
  return world;
}
