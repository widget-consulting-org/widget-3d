'use client';

import { Edges } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import * as THREE from 'three';
import { CONTACT_ENV } from '@/content';
import { BOT_ID } from '@/input/actions';
import { rig } from '@/store/rig';
import { useUniverse } from '@/store/useUniverse';
import { Glow } from './objects/primitives';
import { registry } from './registry';
import { C } from './utils/colors';

/** Per-frame scratch values. Module-level: there is exactly one guide. */
const s = {
  off: new THREE.Vector3(3.3, -1.7, -9), // eased offset in camera space
  aim: new THREE.Object3D(),
  tg: new THREE.Vector3(),
};

function Part({ children, position, edged, partRef }: {
  children: ReactNode;
  position: [number, number, number];
  edged?: boolean;
  partRef?: React.Ref<THREE.Mesh>;
}) {
  return (
    <mesh ref={partRef} position={position}>
      {children}
      {edged && <Edges color={C.orange} />}
    </mesh>
  );
}

const Steel = () => (
  <meshStandardMaterial color={0x34425c} metalness={0.45} roughness={0.35} emissive={C.orange} emissiveIntensity={0.05} />
);

/**
 * W-01, the AI guide: flies beside the camera, leans ahead when you travel,
 * looks at what you look at, blinks, and animates while it talks. Tap it for a hint.
 */
export function GuideBot() {
  const bot = useRef<THREE.Group>(null);
  const head = useRef<THREE.Mesh>(null);
  const eyeL = useRef<THREE.Mesh>(null);
  const eyeR = useRef<THREE.Mesh>(null);
  const tip = useRef<THREE.Mesh>(null);
  const armL = useRef<THREE.Mesh>(null);
  const armR = useRef<THREE.Mesh>(null);
  const core = useRef<THREE.Mesh>(null);
  const jet = useRef<THREE.Group>(null);
  const jetMat = useRef<THREE.SpriteMaterial>(null);
  const hit = useRef<THREE.Mesh>(null);

  useEffect(() => {
    if (hit.current) hit.current.userData.id = BOT_ID;
    registry.setBotHit(hit.current);
    return () => registry.setBotHit(null);
  }, []);

  useFrame((state, delta) => {
    const b = bot.current;
    if (!b || !head.current || !eyeL.current || !eyeR.current || !tip.current || !armL.current || !armR.current) return;
    const dt = Math.min(0.05, delta);
    const t = rig.clock;
    const ts = performance.now() / 1000;
    const m = rig.reduce ? 0 : 1;
    const cam = state.camera;
    const { sel, env, hover, kbId, sheet } = useUniverse.getState();

    // where to fly, in camera space: out of the way of panels, leaning ahead while travelling
    const panel = !!sel || env === CONTACT_ENV;
    const up = panel || env === 0;
    let ox = sheet ? 1.9 : panel ? 1.1 : 3.3;
    let oy = sheet ? (up ? 2 : -3.6) : panel ? -2.6 : -1.7;
    let oz = -9;
    const speed = Math.abs(rig.target - rig.p);
    const lead = Math.min(1, speed * 1.6) * m;
    const fwd = rig.target > rig.p;
    ox *= 1 - lead * 0.45;
    oy += lead * 0.8;
    oz -= lead * (fwd ? 5 : -1.5);
    const k = rig.reduce ? 1 : Math.min(1, dt * 2.4);
    const o = s.off;
    o.x += (ox - o.x) * k;
    o.y += (oy - o.y) * k;
    o.z += (oz - o.z) * k;
    b.position.set(o.x + Math.sin(t * 0.9) * 0.12 * m, o.y + Math.sin(t * 1.7) * 0.14 * m, o.z).applyMatrix4(cam.matrixWorld);

    // look at the focused object, ahead while travelling, else where the pointer is
    const focus = registry.get(sel || (hover !== BOT_ID ? hover : null) || kbId);
    if (focus) s.tg.copy(focus.group.position);
    else if (lead > 0.15 && fwd) s.tg.set(o.x * 0.5, o.y, -60).applyMatrix4(cam.matrixWorld);
    else s.tg.set(rig.sm.x * 2.5, rig.sm.y * 1.5 + 0.3, 0).applyMatrix4(cam.matrixWorld);
    s.aim.position.copy(b.position);
    s.aim.lookAt(s.tg);
    b.quaternion.slerp(s.aim.quaternion, rig.reduce ? 1 : Math.min(1, dt * 4));

    // talking, blinking, tap spin
    rig.talkT = Math.max(0, rig.talkT - dt);
    const talk = rig.talkT > 0 ? 1 : 0;
    rig.botSpin *= Math.pow(0.03, dt);
    head.current.rotation.y = rig.botSpin;
    head.current.rotation.x = talk * Math.sin(ts * 7) * 0.06;
    armL.current.position.set(-1.12 - talk * 0.12, -0.05 + Math.sin(t * 2) * 0.06 * m + talk * Math.sin(ts * 10) * 0.14, 0);
    armR.current.position.set(1.12 + talk * 0.12, -0.05 + Math.sin(t * 2 + 2) * 0.06 * m + talk * Math.sin(ts * 10 + 1.6) * 0.14, 0);
    const blink = ts % 3.7 < 0.12 ? 0.12 : 1;
    const ey = blink * (1 + talk * 0.4 * Math.sin(ts * 14));
    eyeL.current.scale.y = ey;
    eyeR.current.scale.y = ey;
    tip.current.scale.setScalar(1 + talk * 0.6 * Math.abs(Math.sin(ts * 8)));
    if (core.current) core.current.rotation.y = t * 2;
    if (jetMat.current) jetMat.current.opacity = 0.42 + lead * 0.4;
    if (jet.current) jet.current.scale.setScalar(1 + (lead * 1.8) / 2.4);
  });

  return (
    <group ref={bot} scale={0.6}>
      {/* body */}
      <Part position={[0, 0, 0]} edged>
        <boxGeometry args={[1.5, 1.2, 1.15]} />
        <Steel />
        <Part position={[0, 0.18, 0.59]}>
          <boxGeometry args={[0.5, 0.12, 0.04]} />
          <meshBasicMaterial color={C.orange} />
        </Part>
      </Part>
      {/* head: visor, eyes, antenna */}
      <Part position={[0, 1.2, 0]} edged partRef={head}>
        <boxGeometry args={[1.3, 0.95, 1.05]} />
        <Steel />
        <Part position={[0, 0.02, 0.54]}>
          <boxGeometry args={[1.04, 0.44, 0.05]} />
          <meshBasicMaterial color={0x0a111c} />
        </Part>
        <Part position={[-0.26, 0.02, 0.58]} partRef={eyeL}>
          <boxGeometry args={[0.2, 0.2, 0.04]} />
          <meshBasicMaterial color={C.cyan} />
        </Part>
        <Part position={[0.26, 0.02, 0.58]} partRef={eyeR}>
          <boxGeometry args={[0.2, 0.2, 0.04]} />
          <meshBasicMaterial color={C.cyan} />
        </Part>
        <Part position={[0.35, 0.7, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 0.45, 6]} />
          <Steel />
        </Part>
        <Part position={[0.35, 0.96, 0]} partRef={tip}>
          <sphereGeometry args={[0.09, 10, 8]} />
          <meshBasicMaterial color={C.orange} />
        </Part>
      </Part>
      {/* arms */}
      <Part position={[-1.12, -0.05, 0]} edged partRef={armL}>
        <boxGeometry args={[0.36, 0.5, 0.36]} />
        <Steel />
      </Part>
      <Part position={[1.12, -0.05, 0]} edged partRef={armR}>
        <boxGeometry args={[0.36, 0.5, 0.36]} />
        <Steel />
      </Part>
      {/* core + thruster */}
      <Part position={[0, -1.02, 0]} partRef={core}>
        <octahedronGeometry args={[0.34]} />
        <meshBasicMaterial color={C.cyan} />
      </Part>
      <group ref={jet} position={[0, -1.15, 0]}>
        <Glow color={C.orange} scale={2.4} opacity={0.5} materialRef={jetMat} />
      </group>
      {/* invisible but raycastable */}
      <mesh ref={hit} position={[0, 0.5, 0]}>
        <sphereGeometry args={[1.8, 10, 8]} />
        <meshBasicMaterial visible={false} />
      </mesh>
    </group>
  );
}
