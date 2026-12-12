'use client';

import { useFrame } from '@react-three/fiber';
import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { rig } from '@/store/rig';
import { Glow } from '../objects/primitives';
import { TIME } from '../uniforms';
import { portalFragment, portalVertex } from '../shaders/portal';
import { C } from '../utils/colors';
import { pointLit } from '../utils/lights';

const SEG_N = 28;

/** 09 — The contact portal: rings, a swirling disc and a rotating segment crown. */
export function Portal() {
  const uniforms = useMemo(() => ({ uTime: TIME }), []);
  const seg = useRef<THREE.InstancedMesh>(null);
  const segGeo = useMemo(() => new THREE.BoxGeometry(2.4, 1.1, 1.6), []);
  useLayoutEffect(() => {
    const s = seg.current;
    if (!s) return;
    const d = new THREE.Object3D();
    for (let i = 0; i < SEG_N; i++) {
      const a = (i / SEG_N) * Math.PI * 2;
      d.position.set(Math.cos(a) * 28, Math.sin(a) * 28, 0);
      d.rotation.set(0, 0, a + Math.PI / 2);
      d.scale.setScalar(i % 4 === 0 ? 1.5 : 1);
      d.updateMatrix();
      s.setMatrixAt(i, d.matrix);
    }
    s.instanceMatrix.needsUpdate = true;
  }, []);
  useFrame(() => {
    if (seg.current && !rig.reduce) seg.current.rotation.z = rig.clock * 0.06;
  });

  return (
    <group position={[0, 10, -980]}>
      <mesh>
        <torusGeometry args={[22, 0.5, 12, 120]} />
        <meshBasicMaterial color={C.orange} />
      </mesh>
      <mesh>
        <torusGeometry args={[25, 0.14, 8, 120]} />
        <meshBasicMaterial color={C.clay} />
      </mesh>
      <mesh>
        <circleGeometry args={[21.6, 72]} />
        <shaderMaterial
          args={[{ uniforms: uniforms, vertexShader: portalVertex, fragmentShader: portalFragment }]}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>
      <instancedMesh ref={seg} args={[segGeo, undefined, SEG_N]} frustumCulled={false}>
        <meshStandardMaterial color={0x2a3446} metalness={0.4} roughness={0.4} />
      </instancedMesh>
      <Glow color={C.orange} scale={90} opacity={0.35} fog />
      <pointLight color={C.orange} intensity={pointLit(2.2)} distance={110} decay={2} position={[0, 0, 12]} />
    </group>
  );
}
