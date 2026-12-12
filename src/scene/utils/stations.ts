export type V3 = [number, number, number];
export interface Station {
  p: V3;
  l: V3;
}

/**
 * Camera position (p) and look-at point (l) for each environment.
 * Portrait screens pull the camera back; landscape shifts it left so the
 * detail panel on the right does not cover the objects.
 */
export function computeStations(portrait: boolean, sheet: boolean): Station[] {
  const b = portrait ? [0, 10, 12, 12, 12, 12, 12, 12, 26, 0] : [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  const sx = portrait ? [0, 0, 0, 0, 0, 0, 0, 0, 0] : [0, -5, -5, -8, -5, -5, -5, -5, 0];
  return [
    { p: [0, 1.5, 40], l: [0, 3, -100] },
    { p: [sx[1], 2.5, -66 + b[1]], l: [sx[1], 2.5, -110] },
    { p: [sx[2], 4, -192 + b[2]], l: [sx[2], 4, -240] },
    { p: [sx[3], 1.5, -322 + b[3]], l: [sx[3], 0.5, -362] },
    { p: [sx[4], 3, -440 + b[4]], l: [sx[4], 3, -490] },
    { p: [sx[5], 3, -556 + b[5]], l: [sx[5], 2, -604] },
    { p: [sx[6], 4, -676 + b[6]], l: [sx[6], 4, -724] },
    { p: [sx[7], 1, -796 + b[7]], l: [sx[7], 4, -844] },
    { p: [0, 3, -912 + b[8]], l: [sheet ? 0 : 10, sheet ? -8 : 8, -980] },
    // through the portal, up into the open sky
    { p: [0, 42, -1130], l: [0, 45, -1230] },
  ];
}

/** Extra arc added between stations so the flight swoops instead of sliding. */
export function arcOffset(i0: number, s: number, pos: { x: number; y: number }, look: { x: number }) {
  const a = Math.sin(Math.PI * s);
  if (i0 === 2) {
    pos.x += a * 21;
    pos.y += a * 5;
    look.x += a * 6;
  } else if (i0 === 3) {
    pos.y += a * 11;
    pos.x += a * 9;
  } else if (i0 === 5) pos.y += a * 22;
  else if (i0 === 7) pos.y += a * 19;
}

/** Fog / background colour per environment, interpolated during travel. */
export const FOG_COLORS = [0x080c13, 0x0a0f18, 0x07131b, 0x0a0e16, 0x0c0f15, 0x08121a, 0x0a0d17, 0x0d0f14, 0x140d0c, 0x9ccbf0];
