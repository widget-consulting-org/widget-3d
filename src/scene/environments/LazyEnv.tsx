'use client';

import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { ReactNode } from 'react';
import type * as THREE from 'three';
import { rig } from '@/store/rig';
import { useUniverse } from '@/store/useUniverse';

/**
 * Mounts an environment the first time the camera approaches it (CameraRig marks it built),
 * then hides it whenever the camera is far away so it costs nothing to draw.
 */
export function LazyEnv({ index, children }: { index: number; children: ReactNode }) {
  const built = useUniverse((s) => s.built[index]);
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    if (ref.current) ref.current.visible = Math.abs(rig.p - index) < 1.7;
  });
  return built ? <group ref={ref}>{children}</group> : null;
}
