'use client';

import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { itemsOf } from '@/content';
import { rng } from '@/lib/math';
import { InteractiveObject } from '../objects/InteractiveObject';
import { C } from '../utils/colors';
import { useLayout } from '../utils/useLayout';

type Box = { s: [number, number, number]; p: [number, number, number] };

/** Procedural block structures: 0 = stacked tower, 1 = hub with satellites, 2 = skyline. */
function structure(kind: number, seed: number): Box[] {
  const r = rng(seed);
  const out: Box[] = [];
  for (let k = 0; k < 7; k++) {
    if (kind === 0) {
      const w = 5.4 - k * 0.55;
      const px = (r() - 0.5) * 1.2;
      const pz = (r() - 0.5) * 1.2;
      out.push({ s: [w, 1.1, w], p: [px, -5 + k * 1.7, pz] });
    } else if (kind === 1) {
      if (k === 0) out.push({ s: [4.2, 4.2, 4.2], p: [0, 0, 0] });
      else {
        const s: [number, number, number] = [1 + r() * 1.6, 1 + r() * 1.6, 1 + r() * 1.6];
        const a = (k / 6) * 6.283;
        out.push({ s, p: [Math.cos(a) * 4.8, (r() - 0.5) * 6, Math.sin(a) * 4.8] });
      }
    } else {
      const sx = 1.5 + r() * 0.4;
      const sy = 2 + r() * 6;
      const sz = 1.6 + r();
      out.push({ s: [sx, sy, sz], p: [-6 + k * 2, sy / 2 - 4.5, (r() - 0.5) * 2] });
    }
  }
  return out;
}

function Structure({ index, position }: { index: number; position: [number, number, number] }) {
  const item = itemsOf(3)[index];
  const box = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  const edges = useMemo(() => new THREE.EdgesGeometry(box), [box]);
  const mat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: 0x1f2a3b, metalness: 0.4, roughness: 0.4, emissive: C.orange, emissiveIntensity: 0.05 }),
    [],
  );
  useEffect(() => () => mat.dispose(), [mat]);
  const boxes = useMemo(() => structure(index, 100 + index * 13), [index]);
  const edge = index === 2 ? C.cyan : C.orange;

  return (
    <InteractiveObject item={item} position={position} r={6.5} material={mat} flat>
      {boxes.map((b, k) => (
        <mesh key={k} geometry={box} material={mat} scale={b.s} position={b.p}>
          <lineSegments geometry={edges}>
            <lineBasicMaterial color={edge} />
          </lineSegments>
        </mesh>
      ))}
    </InteractiveObject>
  );
}

/** 04 — Sample work shown as architectural block structures. */
export function Constructions() {
  const { portrait } = useLayout();
  const pos = portrait ? [[-7.5, 9], [7.5, 9], [0, -7]] : [[-18, 0], [0, 1.5], [18, 0]];
  return (
    <>
      {itemsOf(3).map((it, i) => (
        <Structure key={it.id} index={i} position={[pos[i][0], pos[i][1], -362 - (i === 1 ? 6 : 0)]} />
      ))}
    </>
  );
}
