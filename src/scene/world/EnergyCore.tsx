'use client';

import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import type * as THREE from 'three';
import { LAST_ENV } from '@/content';
import { clamp } from '@/lib/math';
import { rig } from '@/store/rig';
import { Glow } from '../objects/primitives';
import { coreFragment, coreVertex } from '../shaders/core';
import { SKY, TIME } from '../uniforms';
import { C } from '../utils/colors';

/** The distant cyan source and the warm horizon glow; both give way to daylight past the portal. */
export function EnergyCore() {
  const uniforms = useMemo(() => ({ uTime: TIME, uSky: SKY }), []);
  const core = useRef<THREE.Mesh>(null);
  const coreGlow = useRef<THREE.SpriteMaterial>(null);
  const horizon = useRef<THREE.SpriteMaterial>(null);
  useFrame(() => {
    const dark = 1 - rig.sky;
    if (horizon.current) horizon.current.opacity = (0.62 - 0.055 * clamp(rig.p, 0, LAST_ENV)) * dark;
    if (coreGlow.current) coreGlow.current.opacity = 0.55 * dark;
    if (core.current) core.current.visible = rig.sky < 0.55;
  });
  return (
    <>
      <mesh ref={core} position={[0, 10, -1200]}>
        <sphereGeometry args={[24, 40, 28]} />
        <shaderMaterial args={[{ uniforms: uniforms, vertexShader: coreVertex, fragmentShader: coreFragment }]} fog={false} transparent />
      </mesh>
      <Glow color={C.cyan} scale={150} opacity={0.55} position={[0, 10, -1196]} materialRef={coreGlow} />
      <Glow color={C.orange} scale={620} opacity={0.6} position={[0, -14, -1180]} materialRef={horizon} />
    </>
  );
}
