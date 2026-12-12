'use client';

import { useFrame } from '@react-three/fiber';
import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { rig } from '@/store/rig';
import { C } from '../utils/colors';
import { generateWorld } from '../utils/worldgen';

const dummy = new THREE.Object3D();

/** ~1,200 floating cubes in two instanced draw calls (steel + glowing accents). */
export function CubeField() {
  const world = generateWorld(rig.lite);
  const n = world.cubeCount;
  const ng = world.cubes.length - n;
  const steel = useRef<THREE.InstancedMesh>(null);
  const glow = useRef<THREE.InstancedMesh>(null);
  const geo = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);

  const update = (t: number) => {
    const s = steel.current;
    const g = glow.current;
    if (!s || !g) return;
    const amp = rig.reduce ? 0 : 0.5;
    world.cubes.forEach((c, i) => {
      dummy.position.set(c.x, c.y + Math.sin(t * c.sp + c.ph) * amp, c.z);
      dummy.rotation.set(c.rx, c.ry + t * 0.03 * c.sp, 0);
      dummy.scale.setScalar(c.s);
      dummy.updateMatrix();
      if (i < n) s.setMatrixAt(i, dummy.matrix);
      else g.setMatrixAt(i - n, dummy.matrix);
    });
    s.instanceMatrix.needsUpdate = true;
    g.instanceMatrix.needsUpdate = true;
  };

  useLayoutEffect(() => {
    const s = steel.current;
    if (!s) return;
    const col = new THREE.Color();
    world.shades.forEach((v, i) => s.setColorAt(i, col.setRGB(v * 0.86, v * 0.95, v * 1.12)));
    if (s.instanceColor) s.instanceColor.needsUpdate = true;
    update(0);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useFrame(() => {
    if (!rig.reduce) update(rig.clock);
  });

  return (
    <>
      <instancedMesh ref={steel} args={[geo, undefined, n]} frustumCulled={false}>
        <meshStandardMaterial color={0xffffff} metalness={0.35} roughness={0.42} />
      </instancedMesh>
      <instancedMesh ref={glow} args={[geo, undefined, ng]} frustumCulled={false}>
        <meshBasicMaterial color={C.orange} />
      </instancedMesh>
    </>
  );
}
