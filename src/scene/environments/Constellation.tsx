'use client';

import { useMemo } from 'react';
import * as THREE from 'three';
import { itemsOf } from '@/content';
import { rng } from '@/lib/math';
import { FacetedObject } from '../objects/FacetedObject';
import { GlowPoints, Segments } from '../objects/primitives';
import { C } from '../utils/colors';
import { useLayout } from '../utils/useLayout';

const Z = -724;

/** 07 — Technology clusters on a ring the camera passes through. */
export function Constellation() {
  const { portrait, lite, stations } = useLayout();
  const items = itemsOf(6);
  const cx = stations[6].p[0];
  const R = portrait ? 9 : 12.5;
  const geo = useMemo(() => new THREE.IcosahedronGeometry(1.9, 0), []);

  const { pts, links, stars } = useMemo(() => {
    const r = rng(77);
    const pts: [number, number][] = [];
    const stars: number[] = [];
    items.forEach((_, i) => {
      const a = Math.PI / 2 + (i / items.length) * Math.PI * 2;
      const x = cx + Math.cos(a) * R;
      const y = 4 + Math.sin(a) * R;
      pts.push([x, y]);
      for (let k = 0; k < (lite ? 14 : 30); k++) {
        const d = 1.5 + r() * 4.5;
        const b = r() * 6.283;
        const c = (r() - 0.5) * 6;
        stars.push(x + Math.cos(b) * d, y + Math.sin(b) * d, Z + c);
      }
    });
    const links = pts.flatMap((q, i) => {
      const n1 = pts[(i + 1) % pts.length];
      const n2 = pts[(i + 2) % pts.length];
      return [q[0], q[1], Z, n1[0], n1[1], Z, q[0], q[1], Z, n2[0], n2[1], Z];
    });
    return { pts, links, stars };
  }, [items, cx, R, lite]);

  return (
    <>
      {items.map((it, i) => (
        <FacetedObject
          key={it.id}
          item={it}
          geometry={geo}
          edge={i === 3 ? C.cyan : C.orange}
          r={3.2}
          position={[pts[i][0], pts[i][1], Z]}
        />
      ))}
      <Segments points={links} color={C.orange} opacity={0.4} />
      <GlowPoints points={stars} color={C.cyan} size={0.9} />
      <mesh position={[cx, 4, Z]}>
        <torusGeometry args={[R + 4.5, 0.05, 6, 96]} />
        <meshBasicMaterial color={C.clay} />
      </mesh>
    </>
  );
}
