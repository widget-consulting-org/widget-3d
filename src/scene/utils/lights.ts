/**
 * The prototype's light values were tuned for three.js' legacy (non-physical) light units.
 * three r155+ is physically based: ambient/directional need ×π, and point lights with
 * decay 2 now fall off with 1/d², so they need a much larger intensity at our distances.
 * Tune these two numbers, not every light.
 */
export const LIGHT_SCALE = Math.PI;
export const POINT_SCALE = 120;

export const lit = (i: number) => i * LIGHT_SCALE;
export const pointLit = (i: number) => i * POINT_SCALE;
