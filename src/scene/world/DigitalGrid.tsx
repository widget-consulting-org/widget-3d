'use client';

import { useMemo } from 'react';
import * as THREE from 'three';
import { gridFragment, gridVertex } from '../shaders/grid';
import { CAM_POS, SKY, TIME } from '../uniforms';
import { C } from '../utils/colors';

/** Infinite-looking floor grid. The camera position drives the distance fade. */
export function DigitalGrid() {
  const uniforms = useMemo(
    () => ({ uTime: TIME, uSky: SKY, uCam: CAM_POS, cA: { value: new THREE.Color(C.clay) }, cB: { value: new THREE.Color(C.orange) } }),
    [],
  );
  return (
    <mesh rotation-x={-Math.PI / 2} position={[0, -8, -640]}>
      <planeGeometry args={[900, 1900]} />
      <shaderMaterial
        args={[{ uniforms: uniforms, vertexShader: gridVertex, fragmentShader: gridFragment }]}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}
