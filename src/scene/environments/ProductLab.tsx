'use client';

import { useFrame } from '@react-three/fiber';
import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { itemsOf } from '@/content';
import { rig } from '@/store/rig';
import { FacetedObject } from '../objects/FacetedObject';
import { Segments } from '../objects/primitives';
import { C } from '../utils/colors';
import { pointLit } from '../utils/lights';
import { useLayout } from '../utils/useLayout';

const ORBIT_N = 12;

/** 06 — Edulink as a hub platform, feature satellites and tenants in orbit. */
export function ProductLab() {
  const { portrait, stations } = useLayout();
  const items = itemsOf(5);
  const cx = stations[5].p[0];
  const pos = portrait ? [[0, 1], [-7, 12], [7, 12], [0, -10]] : [[0, 0], [-16, 7], [0, 12], [16, 7]];
  const geos = useMemo(
    () => [
      new THREE.CylinderGeometry(5.2, 5.2, 2.2, 6),
      new THREE.BoxGeometry(3.6, 3.6, 3.6),
      new THREE.OctahedronGeometry(2.8),
      new THREE.IcosahedronGeometry(2.7),
    ],
    [],
  );
  const hub: [number, number, number] = [cx + pos[0][0], 2 + pos[0][1], -604];
  const spokes = pos.slice(1).flatMap(([x, y]) => [...hub, cx + x, 2 + y, -604]);

  const orbit = useRef<THREE.InstancedMesh>(null);
  const cube = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  useLayoutEffect(() => {
    const o = orbit.current;
    if (!o) return;
    const d = new THREE.Object3D();
    for (let i = 0; i < ORBIT_N; i++) {
      const a = (i / ORBIT_N) * Math.PI * 2;
      d.position.set(Math.cos(a) * 9, 0, Math.sin(a) * 9);
      d.rotation.set(0, -a, 0);
      d.scale.setScalar(i % 3 === 0 ? 1.5 : 0.9);
      d.updateMatrix();
      o.setMatrixAt(i, d.matrix);
    }
    o.instanceMatrix.needsUpdate = true;
  }, []);
  useFrame(() => {
    if (orbit.current && !rig.reduce) orbit.current.rotation.y = rig.clock * 0.18;
  });

  return (
    <>
      {items.map((it, i) => (
        <FacetedObject
          key={it.id}
          item={it}
          geometry={geos[i]}
          edge={i === 0 ? C.cyan : C.orange}
          r={i === 0 ? 5.6 : 3.6}
          flat={i === 0}
          position={[cx + pos[i][0], 2 + pos[i][1], -604]}
        />
      ))}
      <Segments points={spokes} color={C.cyan} opacity={0.45} />
      <group position={hub} rotation-x={0.3}>
        <instancedMesh ref={orbit} args={[cube, undefined, ORBIT_N]} frustumCulled={false}>
          <meshStandardMaterial color={0x4a5a75} metalness={0.4} roughness={0.4} emissive={C.orange} emissiveIntensity={0.25} />
        </instancedMesh>
        <mesh rotation-x={Math.PI / 2}>
          <torusGeometry args={[9, 0.06, 6, 80]} />
          <meshBasicMaterial color={C.clay} />
        </mesh>
      </group>
      <pointLight color={C.cyan} intensity={pointLit(1.3)} distance={60} decay={2} position={[cx, 8, -594]} />
    </>
  );
}
