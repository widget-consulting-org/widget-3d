'use client';

import { useFrame, useThree } from '@react-three/fiber';
import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { rng } from '@/lib/math';
import { cloudFragment, cloudVertex, domeFragment, domeVertex } from '../shaders/sky';
import { SKY } from '../uniforms';
import { useLayout } from '../utils/useLayout';

/** Deterministic cloud banks and floating white cubes (same seed as the prototype). */
function generateSky(lite: boolean) {
  const r = rng(909);
  const nc = lite ? 36 : 70;
  const per = lite ? 7 : 10;
  const pos = new Float32Array(nc * per * 3);
  const size = new Float32Array(nc * per);
  for (let c = 0; c < nc; c++) {
    const cx = (r() * 2 - 1) * 460;
    const cy = -6 + r() * 30;
    const cz = -1010 - r() * 760;
    const w = 22 + r() * 40;
    for (let k = 0; k < per; k++) {
      const i = c * per + k;
      pos[i * 3] = cx + (r() * 2 - 1) * w;
      pos[i * 3 + 1] = cy + (r() - 0.3) * 9;
      pos[i * 3 + 2] = cz + (r() * 2 - 1) * w * 0.5;
      size[i] = 26 + r() * 44;
    }
  }
  const cubes: THREE.Matrix4[] = [];
  const d = new THREE.Object3D();
  for (let i = 0; i < (lite ? 26 : 60); i++) {
    let x = (r() * 2 - 1) * 90;
    if (Math.abs(x) < 14) x += x < 0 ? -14 : 14;
    d.position.set(x, 22 + r() * 60, -1090 - r() * 260);
    d.rotation.set(r(), r() * 3, 0);
    d.scale.setScalar(1.5 + r() * 5);
    d.updateMatrix();
    cubes.push(d.matrix.clone());
  }
  return { pos, size, cubes };
}

/** 10 — Beyond the portal: daylight dome, clouds and white cubes. */
export function OpenSky() {
  const { lite, portrait } = useLayout();
  const height = useThree((s) => s.size.height);
  const dpr = useThree((s) => s.viewport.dpr);
  const sky = useMemo(() => generateSky(lite), [lite]);

  const cloudGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(sky.pos, 3));
    g.setAttribute('aSize', new THREE.BufferAttribute(sky.size, 1));
    return g;
  }, [sky]);

  // World-size → pixel-size factor for the cloud sprites (depends on viewport height, dpr and fov).
  const cloudUniforms = useMemo(() => {
    const fov = portrait ? 72 : 58;
    return { uSky: SKY, uScale: { value: (height * dpr) / (2 * Math.tan((fov * Math.PI) / 360)) } };
  }, [height, dpr, portrait]);
  const domeUniforms = useMemo(() => ({ uSky: SKY }), []);

  const cubes = useRef<THREE.InstancedMesh>(null);
  const cubeGeo = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  useLayoutEffect(() => {
    const m = cubes.current;
    if (!m) return;
    sky.cubes.forEach((mat, i) => m.setMatrixAt(i, mat));
    m.instanceMatrix.needsUpdate = true;
  }, [sky]);

  // The dome travels with the camera, so it always surrounds it.
  const dome = useRef<THREE.Mesh>(null);
  useFrame((state) => dome.current?.position.copy(state.camera.position));

  return (
    <>
      <mesh ref={dome} renderOrder={-1} frustumCulled={false}>
        <sphereGeometry args={[1400, 32, 20]} />
        <shaderMaterial
          args={[{ uniforms: domeUniforms, vertexShader: domeVertex, fragmentShader: domeFragment }]}
          side={THREE.BackSide}
          fog={false}
          transparent
          depthWrite={false}
        />
      </mesh>
      <points geometry={cloudGeo} frustumCulled={false} renderOrder={1}>
        <shaderMaterial
          args={[{ uniforms: cloudUniforms, vertexShader: cloudVertex, fragmentShader: cloudFragment }]}
          transparent
          depthWrite={false}
          fog={false}
        />
      </points>
      <instancedMesh key={sky.cubes.length} ref={cubes} args={[cubeGeo, undefined, sky.cubes.length]} frustumCulled={false}>
        <meshStandardMaterial color={0xffffff} metalness={0.1} roughness={0.5} emissive={0xbfd6ee} emissiveIntensity={0.55} />
      </instancedMesh>
    </>
  );
}
