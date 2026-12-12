'use client';

import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { C } from '../utils/colors';
import { InteractiveObject, type InteractiveProps } from './InteractiveObject';

type Props = Omit<InteractiveProps, 'children' | 'material'> & {
  geometry: THREE.BufferGeometry;
  edge: number;
};

/** The standard selectable object: flat-shaded steel solid with glowing edges. */
export function FacetedObject({ geometry, edge, ...rest }: Props) {
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: C.steel,
        metalness: 0.4,
        roughness: 0.38,
        flatShading: true,
        emissive: edge,
        emissiveIntensity: 0.05,
      }),
    [edge],
  );
  const edges = useMemo(() => new THREE.EdgesGeometry(geometry), [geometry]);
  useEffect(() => () => material.dispose(), [material]);
  useEffect(() => () => edges.dispose(), [edges]);

  return (
    <InteractiveObject {...rest} material={material}>
      <mesh geometry={geometry} material={material}>
        <lineSegments geometry={edges}>
          <lineBasicMaterial color={edge} />
        </lineSegments>
      </mesh>
    </InteractiveObject>
  );
}
