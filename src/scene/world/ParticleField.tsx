'use client';

import { useThree } from '@react-three/fiber';
import { useMemo } from 'react';
import * as THREE from 'three';
import { rng } from '@/lib/math';
import { rig } from '@/store/rig';
import { SKY, TIME } from '../uniforms';
import { particlesFragment, particlesVertex } from '../shaders/particles';

/** Drifting dust, one draw call, animated entirely in the vertex shader. */
export function ParticleField() {
  const dpr = useThree((s) => s.viewport.dpr);
  const geo = useMemo(() => {
    const n = rig.lite ? 1400 : 4200;
    const r = rng(3);
    const pos = new Float32Array(n * 3);
    const sd = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      pos[i * 3] = (r() * 2 - 1) * 55;
      pos[i * 3 + 1] = -8 + r() * 48;
      pos[i * 3 + 2] = 70 - r() * 1200;
      sd[i] = r();
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aS', new THREE.BufferAttribute(sd, 1));
    return g;
  }, []);
  const uniforms = useMemo(() => ({ uTime: TIME, uSky: SKY, uPx: { value: dpr } }), [dpr]);

  return (
    <points geometry={geo} frustumCulled={false}>
      <shaderMaterial
        args={[{ uniforms: uniforms, vertexShader: particlesVertex, fragmentShader: particlesFragment }]}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
