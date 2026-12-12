'use client';

import { useMemo } from 'react';
import * as THREE from 'three';
import { itemsOf } from '@/content';
import { FacetedObject } from '../objects/FacetedObject';
import { Segments } from '../objects/primitives';
import { C } from '../utils/colors';
import { useLayout } from '../utils/useLayout';

/** 05 — A tunnel of five gates the camera flies through, one stage marker per gate. */
export function MethodGates() {
  const { portrait, stations } = useLayout();
  const items = itemsOf(4);
  const cx = stations[4].p[0];
  const gate = useMemo(() => new THREE.TorusGeometry(8.5, 0.16, 4, 4), []);
  const marker = useMemo(() => new THREE.OctahedronGeometry(2.1), []);

  const markers = items.map((_, i) => {
    const z = -474 - i * 12;
    const side = i % 2 ? 1 : -1;
    const x = cx + side * (portrait ? 5.5 : 10.5);
    const y = portrait ? 3 + side * 6 : 3 + (i % 2 ? 2.5 : -1.5);
    return [x, y, z] as [number, number, number];
  });
  const path = markers.slice(1).flatMap((b, i) => [...markers[i], ...b]);

  return (
    <>
      {items.map((it, i) => {
        const z = -474 - i * 12;
        const color = i === 4 ? C.cyan : i % 2 ? C.clay : C.orange;
        return (
          <group key={it.id}>
            <mesh geometry={gate} position={[cx, 3, z]} rotation-z={Math.PI / 4 + i * 0.16}>
              <meshBasicMaterial color={color} />
            </mesh>
            <FacetedObject item={it} geometry={marker} edge={i === 4 ? C.cyan : C.orange} r={3} position={markers[i]} />
          </group>
        );
      })}
      <Segments points={path} color={C.orange} opacity={0.6} />
    </>
  );
}
