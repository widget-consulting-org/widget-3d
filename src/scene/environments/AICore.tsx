'use client';

import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { itemsOf } from '@/content';
import { rng } from '@/lib/math';
import { rig } from '@/store/rig';
import { FacetedObject } from '../objects/FacetedObject';
import { Glow, Segments } from '../objects/primitives';
import { getGlowTexture } from '../utils/glowTexture';
import { C } from '../utils/colors';
import { pointLit } from '../utils/lights';
import { useLayout } from '../utils/useLayout';

function buildNetwork(lite: boolean) {
  const r = rng(42);
  const nodes: THREE.Vector3[] = [];
  for (let i = 0; i < (lite ? 40 : 84); i++)
    nodes.push(new THREE.Vector3(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1).normalize().multiplyScalar(11 + r() * 8));
  const nodePts = nodes.flatMap((v) => [v.x, v.y, v.z]);
  const edges: [THREE.Vector3, THREE.Vector3][] = [];
  const edgePts: number[] = [];
  nodes.forEach((v, i) => {
    nodes
      .map((w, j) => [v.distanceToSquared(w), j] as const)
      .filter((a) => a[1] !== i)
      .sort((a, b) => a[0] - b[0])
      .slice(0, 2)
      .forEach(([, j]) => {
        edges.push([v, nodes[j]]);
        edgePts.push(v.x, v.y, v.z, nodes[j].x, nodes[j].y, nodes[j].z);
      });
    if (i % 5 === 0) {
      edges.push([new THREE.Vector3(), v]);
      edgePts.push(0, 0, 0, v.x, v.y, v.z);
    }
  });
  const nP = lite ? 40 : 120;
  const pulses = Array.from({ length: nP }, () => ({ e: Math.floor(r() * edges.length), t: r(), sp: 0.25 + r() * 0.6 }));
  const pulseGeo = new THREE.BufferGeometry();
  pulseGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(nP * 3), 3));
  const nodeGeo = new THREE.BufferGeometry();
  nodeGeo.setAttribute('position', new THREE.Float32BufferAttribute(nodePts, 3));
  return { edges, edgePts, pulses, pulseGeo, nodeGeo };
}

/**
 * The node graph and its pulse simulation. Cached at module level (one per quality level):
 * the frame loop mutates the pulses, which React must not own.
 */
const networks = new Map<boolean, ReturnType<typeof buildNetwork>>();
const getNetwork = (lite: boolean) => {
  let n = networks.get(lite);
  if (!n) networks.set(lite, (n = buildNetwork(lite)));
  return n;
};

const CENTER: [number, number, number] = [0, 4, -240];

/** 03 — Neural network core: nested shells, a node graph with travelling pulses, four data nodes. */
export function AICore() {
  const { portrait, lite } = useLayout();
  const items = itemsOf(2);

  const net = getNetwork(lite);

  const shellGeos = useMemo(
    () => [
      new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(6, 1)),
      new THREE.EdgesGeometry(new THREE.OctahedronGeometry(10, 1)),
      new THREE.EdgesGeometry(new THREE.BoxGeometry(15, 15, 15)),
    ],
    [],
  );
  const nodeGeo = useMemo(() => new THREE.OctahedronGeometry(1.7), []);
  const glowMap = useMemo(() => getGlowTexture(), []);

  const k = portrait ? 0.55 : 1;
  const dp = [[-17 * k, 7], [17 * k, 8], [-15 * k, -6], [16 * k, -5]];
  const links = dp.flatMap(([x, y]) => [x, y, 8, 0, 0, 0]);

  const s1 = useRef<THREE.LineSegments>(null);
  const s2 = useRef<THREE.LineSegments>(null);
  const s3 = useRef<THREE.LineSegments>(null);
  const netRef = useRef<THREE.Group>(null);
  const heart = useRef<THREE.Mesh>(null);
  const spin = useRef(0);

  useFrame((_, delta) => {
    if (Math.abs(rig.p - 2) >= 1.7 || !s1.current || !s2.current || !s3.current || !netRef.current || !heart.current) return;
    const net = getNetwork(rig.lite); // read from the module cache, not from render
    const dt = Math.min(0.05, delta);
    const t = rig.clock;
    const m = rig.reduce ? 0 : 1;
    rig.coreSpin *= Math.pow(0.05, dt);
    spin.current += rig.coreSpin * dt * 4;
    const sp = spin.current;
    s1.current.rotation.set(t * 0.25 * m, t * 0.35 * m + sp, 0);
    s2.current.rotation.set(-t * 0.12 * m, -t * 0.18 * m + sp, 0);
    s3.current.rotation.set(t * 0.05 * m, t * 0.08 * m + sp * 0.5, t * 0.04 * m);
    netRef.current.rotation.y = t * 0.05 * m + sp * 0.7;
    heart.current.scale.setScalar(1 + Math.sin(t * 2.2) * 0.08 * m);
    const attr = net.pulseGeo.attributes.position as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    net.pulses.forEach((p, i) => {
      p.t += dt * p.sp * m;
      if (p.t > 1) {
        p.t = 0;
        p.e = (p.e + 7) % net.edges.length;
      }
      const [A, B] = net.edges[p.e];
      arr[i * 3] = A.x + (B.x - A.x) * p.t;
      arr[i * 3 + 1] = A.y + (B.y - A.y) * p.t;
      arr[i * 3 + 2] = A.z + (B.z - A.z) * p.t;
    });
    attr.needsUpdate = true;
  });

  return (
    <>
      <group position={CENTER}>
        <mesh ref={heart}>
          <icosahedronGeometry args={[2.6, 1]} />
          <meshBasicMaterial color={C.cyan} />
        </mesh>
        <Glow color={C.cyan} scale={30} opacity={0.6} fog />
        <lineSegments ref={s1} geometry={shellGeos[0]}>
          <lineBasicMaterial color={C.cyan} transparent opacity={0.85} />
        </lineSegments>
        <lineSegments ref={s2} geometry={shellGeos[1]}>
          <lineBasicMaterial color={C.orange} transparent opacity={0.8} />
        </lineSegments>
        <lineSegments ref={s3} geometry={shellGeos[2]}>
          <lineBasicMaterial color={C.clay} transparent opacity={0.45} />
        </lineSegments>
        <group ref={netRef}>
          <points geometry={net.nodeGeo} dispose={null}>
            <pointsMaterial color={C.cyan} size={0.55} sizeAttenuation />
          </points>
          <Segments points={net.edgePts} color={C.orange} opacity={0.32} />
          <points geometry={net.pulseGeo} frustumCulled={false} dispose={null}>
            <pointsMaterial
              color={C.orange}
              size={0.8}
              sizeAttenuation
              transparent
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              map={glowMap}
            />
          </points>
        </group>
        <Segments points={links} color={C.cyan} opacity={0.5} />
        <pointLight color={C.cyan} intensity={pointLit(1.6)} distance={70} decay={2} />
      </group>
      {items.map((it, i) => (
        <FacetedObject
          key={it.id}
          item={it}
          geometry={nodeGeo}
          edge={C.cyan}
          r={2.8}
          position={[dp[i][0], dp[i][1] + 4, -232]}
        />
      ))}
    </>
  );
}
