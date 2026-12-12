'use client';

import { useFrame } from '@react-three/fiber';
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import type { ReactNode } from 'react';
import * as THREE from 'three';
import type { ContentItem } from '@/content';
import { rig } from '@/store/rig';
import { useUniverse } from '@/store/useUniverse';
import { registry } from '../registry';
import type { V3 } from '../utils/stations';

export interface InteractiveProps {
  item: ContentItem;
  /** World-space position (keep environment groups at the origin). */
  position: V3;
  rotation?: V3;
  /** Radius of the invisible hit sphere used for picking and camera framing. */
  r: number;
  /** Material whose emissive intensity reacts to hover / focus. */
  material?: THREE.MeshStandardMaterial;
  /** No tumble around X (structures that must stay upright). */
  flat?: boolean;
  /** No spin at all. */
  still?: boolean;
  children: ReactNode;
}

const tmp = new THREE.Vector3();

/** Objects are drawn larger than modelled; constructions a little less (they are big already). */
const scaleFor = (env: number) => (env === 3 ? 1.15 : 1.3);

/** Wraps any visual so it can be hovered, focused, selected and framed by the camera. */
export function InteractiveObject({ item, position, rotation, r, material, flat, still, children }: InteractiveProps) {
  const group = useRef<THREE.Group>(null);
  const hit = useRef<THREE.Mesh>(null);
  const anim = useRef({ h: 0, px: 0 });
  // Held in a ref so the frame loop may mutate it (props are immutable to React).
  const mat = useRef<THREE.MeshStandardMaterial | undefined>(undefined);
  useEffect(() => {
    mat.current = material;
  }, [material]);
  const [x, y, z] = position;
  const base = useMemo(() => new THREE.Vector3(x, y, z), [x, y, z]);
  const k = scaleFor(item.env);

  useLayoutEffect(() => {
    if (!group.current || !hit.current) return;
    hit.current.userData.id = item.id;
    registry.add({ id: item.id, env: item.env, group: group.current, hit: hit.current, base, r, k });
    return () => registry.remove(item.id);
  }, [item.id, item.env, base, r, k]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const cam = state.camera;
    if (Math.abs(base.z - cam.position.z) > 160) return;
    const dt = Math.min(0.05, delta);
    const { hover, kbId, sel } = useUniverse.getState();
    const a = anim.current;
    const on = item.id === hover || item.id === kbId || item.id === sel ? 1 : 0;
    const hk = Math.min(1, dt * 8);
    a.h += (on - a.h) * hk;
    tmp.copy(base).project(cam);
    const dd = Math.hypot(tmp.x - rig.ptr.x, tmp.y - rig.ptr.y);
    a.px += ((rig.touch || sel ? 0 : Math.max(0, 1 - dd / 0.55)) - a.px) * hk;

    const m = rig.reduce ? 0 : 1;
    g.scale.setScalar((1 + a.h * 0.16 + a.px * 0.07) * k);
    if (mat.current) mat.current.emissiveIntensity = 0.05 + a.h * 0.2 + a.px * 0.08;
    if (!still) g.rotation.y += dt * (0.25 + a.h * 1.3) * m + dt * a.h * (1 - m) * 0.6;
    if (!flat) g.rotation.x += dt * 0.1 * m;
    g.position.set(base.x, base.y + Math.sin(rig.clock * 0.8 + base.x) * 0.35 * m + a.h * 0.5, base.z + a.h * 2.2);
  });

  return (
    <group ref={group} position={position} rotation={rotation} scale={k}>
      {children}
      <mesh ref={hit}>
        <sphereGeometry args={[r, 10, 8]} />
        {/* invisible but still raycastable */}
        <meshBasicMaterial visible={false} />
      </mesh>
    </group>
  );
}
