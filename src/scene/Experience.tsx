'use client';

import { PerformanceMonitor } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { useEffect, useState } from 'react';
import { isLite, prefersReducedMotion } from '@/lib/device';
import { sound } from '@/lib/audio';
import { rig } from '@/store/rig';
import { useUniverse } from '@/store/useUniverse';
import { GUIDE } from '@/content';
import { clearSpeech, say } from '@/guide/speech';
import { CameraRig } from './CameraRig';
import { GuideBot } from './GuideBot';
import { Environments } from './environments';
import { C } from './utils/colors';
import { CubeField } from './world/CubeField';
import { DigitalGrid } from './world/DigitalGrid';
import { EnergyCore } from './world/EnergyCore';
import { LineWork } from './world/LineWork';
import { ParticleField } from './world/ParticleField';
import { SkyLighting } from './world/SkyLighting';

/** The WebGL scene. Loaded client-side only (see Universe.tsx). */
export default function Experience() {
  // Decide quality once, before the first render of the scene.
  const [lite] = useState(() => {
    rig.lite = isLite();
    rig.reduce = prefersReducedMotion();
    sound.reduce = rig.reduce;
    return rig.lite;
  });
  const maxDpr = lite ? 1.5 : 2;
  const [dpr, setDpr] = useState(maxDpr);

  useEffect(() => {
    rig.ready = true;
    const hello = setTimeout(() => say(GUIDE.hello), 1200);
    return () => {
      clearTimeout(hello);
      clearSpeech();
      rig.ready = false;
      sound.dispose();
    };
  }, []);

  return (
    <Canvas
      aria-hidden="true"
      className="universe-canvas"
      dpr={dpr}
      camera={{ fov: 58, near: 0.1, far: 1600, position: [0, 1.5, 40] }}
      gl={{ antialias: !lite, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener('webglcontextlost', (e) => {
          e.preventDefault();
          useUniverse.setState({ noGL: true });
        });
      }}
    >
      {/* Adaptive quality: step the pixel ratio down when frames run long. */}
      <PerformanceMonitor onDecline={() => setDpr((d) => Math.max(0.75, d - 0.25))} />
      <color attach="background" args={[C.bg]} />
      <fogExp2 attach="fog" args={[C.bg, 0.0065]} />

      <SkyLighting />

      <CameraRig />
      <GuideBot />
      <DigitalGrid />
      <LineWork />
      <CubeField />
      <ParticleField />
      <EnergyCore />
      <Environments />
    </Canvas>
  );
}
