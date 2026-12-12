'use client';

import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import { rig } from '@/store/rig';
import { C } from '../utils/colors';
import { lit } from '../utils/lights';

/** Scene lights and fog density. Brighter, thinner air as the camera rises into the open sky. */
export function SkyLighting() {
  const hemi = useRef<THREE.HemisphereLight>(null);
  const sun = useRef<THREE.DirectionalLight>(null);
  useFrame((state) => {
    const s = rig.sky;
    if (hemi.current) hemi.current.intensity = lit(0.9 + 0.9 * s);
    if (sun.current) sun.current.intensity = lit(0.85 + 0.6 * s);
    if (state.scene.fog instanceof THREE.FogExp2) state.scene.fog.density = 0.0065 - 0.003 * s;
  });
  return (
    <>
      <hemisphereLight ref={hemi} args={[0x3a4a66, 0x1c0f08, lit(0.9)]} />
      <directionalLight ref={sun} color={0xcfd8e8} intensity={lit(0.85)} position={[0.3, 0.7, 1]} />
      <directionalLight color={C.orange} intensity={lit(1.7)} position={[0, -1, -0.25]} />
      <directionalLight color={C.cyan} intensity={lit(0.45)} position={[0, 0.3, -1]} />
    </>
  );
}
