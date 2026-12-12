'use client';

import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { rig } from '@/store/rig';
import { C } from '../utils/colors';
import { generateWorld } from '../utils/worldgen';

/** Architectural line work along both sides of the corridor; fades out in the open sky. */
export function LineWork() {
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(generateWorld(rig.lite).lines, 3));
    return g;
  }, []);
  const mat = useRef<THREE.LineBasicMaterial>(null);
  useFrame(() => {
    if (mat.current) mat.current.opacity = 0.5 * (1 - rig.sky);
  });
  return (
    <lineSegments geometry={geo}>
      <lineBasicMaterial ref={mat} color={C.clay} transparent opacity={0.5} />
    </lineSegments>
  );
}
