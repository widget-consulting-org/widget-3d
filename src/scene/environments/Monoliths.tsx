'use client';

import { useMemo } from 'react';
import * as THREE from 'three';
import { itemsOf } from '@/content';
import { FacetedObject } from '../objects/FacetedObject';
import { C } from '../utils/colors';
import { pointLit } from '../utils/lights';
import { useLayout } from '../utils/useLayout';

/** 08 — Three principles as three monoliths standing on the grid. */
export function Monoliths() {
  const { portrait, stations } = useLayout();
  const cx = stations[7].p[0];
  const geo = useMemo(() => new THREE.BoxGeometry(5, 17, 1.6), []);
  const xs = portrait ? [-7.5, 0, 7.5] : [-14, 0, 14];
  return (
    <>
      {itemsOf(7).map((it, i) => (
        <FacetedObject
          key={it.id}
          item={it}
          geometry={geo}
          edge={i === 1 ? C.cyan : C.orange}
          r={6}
          flat
          still
          position={[cx + xs[i], 0.9, -844 - (i === 1 ? 7 : 0)]}
          rotation={[0, (i - 1) * -0.35, 0]}
        />
      ))}
      <pointLight color={C.orange} intensity={pointLit(1.6)} distance={70} decay={2} position={[cx, 12, -830]} />
    </>
  );
}
