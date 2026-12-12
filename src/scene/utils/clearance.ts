/**
 * Returns false where decoration (cubes, line work) would block the flight path
 * or overlap an environment. Shared by every generated layer.
 */
export function isClear(x: number, y: number, z: number): boolean {
  const ax = Math.abs(x);
  if (z < -1035) return false; // past the portal: open sky, no corridor decoration
  if (ax < 11 && y < 12) return false;
  if (ax < 17 && ((z < -320 && z > -445 && y < 24) || (z < -550 && z > -680 && y < 36) || (z < -790 && z > -915 && y < 32)))
    return false;
  if (z < -90 && z > -135 && ax < 27 && y < 20) return false;
  if (z < -175 && z > -335 && ax < 27 && y < 17) return false;
  if (z < -210 && z > -270 && ax < 25 && y < 28) return false;
  if (z < -335 && z > -398 && ax < 31 && y < 19) return false;
  if (z < -455 && z > -535 && ax < 18 && y < 16) return false;
  if (z < -575 && z > -635 && ax < 27 && y < 22) return false;
  if (z < -695 && z > -755 && ax < 27 && y < 24) return false;
  if (z < -815 && z > -875 && ax < 27 && y < 26) return false;
  if (z < -945 && z > -1015 && ax < 30 && y < 40) return false;
  return true;
}
