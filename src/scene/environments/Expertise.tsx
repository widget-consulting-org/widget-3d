'use client';

import { useMemo } from 'react';
import * as THREE from 'three';
import { itemsOf } from '@/content';
import { FacetedObject } from '../objects/FacetedObject';
import { C } from '../utils/colors';
import { useLayout } from '../utils/useLayout';

/** 02 — Six capabilities as six distinct solids. */
export function Expertise() {
  const { portrait } = useLayout();
  const items = itemsOf(1);
  const geos = useMemo(
    () => [
      new THREE.BoxGeometry(5.8, 5.8, 5.8),
      new THREE.OctahedronGeometry(4.3),
      new THREE.TetrahedronGeometry(4.9),
      new THREE.CylinderGeometry(3.6, 3.6, 4.6, 6),
      new THREE.IcosahedronGeometry(4.1),
      new THREE.DodecahedronGeometry(4),
    ],
    [],
  );
  const pos = portrait
    ? [[-6.5, 13], [6.5, 13], [-6.5, 3.5], [6.5, 3.5], [-6.5, -6], [6.5, -6]]
    : [[-16, 7.5], [0, 9], [16, 7.5], [-16, -3], [0, -4.5], [16, -3]];

  return (
    <>
      {items.map((it, i) => (
        <FacetedObject
          key={it.id}
          item={it}
          geometry={geos[i]}
          edge={i === 4 ? C.cyan : C.orange}
          r={5}
          position={[pos[i][0], pos[i][1], -110 - (i % 3 === 1 ? 4 : 0)]}
        />
      ))}
    </>
  );
}
