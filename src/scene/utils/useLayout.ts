'use client';

import { useThree } from '@react-three/fiber';
import { useMemo } from 'react';
import { rig } from '@/store/rig';
import { computeStations } from './stations';

/** Screen-dependent layout: portrait/sheet flags, lite mode and camera stations. */
export function useLayout() {
  const { width, height } = useThree((s) => s.size);
  const portrait = width / Math.max(1, height) < 0.8;
  const sheet = width <= 900;
  return useMemo(
    () => ({ portrait, sheet, lite: rig.lite, stations: computeStations(portrait, sheet) }),
    [portrait, sheet],
  );
}
