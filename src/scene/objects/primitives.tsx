'use client';

import { useMemo } from 'react';
import * as THREE from 'three';
import { getGlowTexture } from '../utils/glowTexture';
import type { V3 } from '../utils/stations';

/** Line segments from a flat xyz array (pairs of points). */
export function Segments({ points, color, opacity = 1 }: { points: ArrayLike<number>; color: number; opacity?: number }) {
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(Array.from(points), 3));
    return g;
  }, [points]);
  return (
    <lineSegments geometry={geo}>
      <lineBasicMaterial color={color} transparent={opacity < 1} opacity={opacity} />
    </lineSegments>
  );
}

/** Additive radial glow sprite. */
export function Glow({ color, scale, opacity, fog = false, position, materialRef }: {
  color: number;
  scale: number;
  opacity: number;
  fog?: boolean;
  position?: V3;
  materialRef?: React.Ref<THREE.SpriteMaterial>;
}) {
  const map = useMemo(() => getGlowTexture(), []);
  return (
    <sprite position={position} scale={[scale, scale, 1]}>
      <spriteMaterial
        ref={materialRef}
        map={map}
        color={color}
        transparent
        opacity={opacity}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        fog={fog}
      />
    </sprite>
  );
}

/** Glowing point cloud using the shared glow texture. */
export function GlowPoints({ points, color, size }: { points: ArrayLike<number>; color: number; size: number }) {
  const map = useMemo(() => getGlowTexture(), []);
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(Array.from(points), 3));
    return g;
  }, [points]);
  return (
    <points geometry={geo}>
      <pointsMaterial
        color={color}
        size={size}
        sizeAttenuation
        transparent
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        map={map}
      />
    </points>
  );
}
