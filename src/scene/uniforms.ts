import * as THREE from 'three';

/**
 * Uniforms shared by every shader. CameraRig writes them once per frame;
 * materials only reference them. Module-level so components never mutate
 * hook-returned values (React Compiler rule `react-hooks/immutability`).
 *
 * IMPORTANT: pass them through the constructor, `<shaderMaterial args={[{ uniforms, vertexShader, fragmentShader }]} />`.
 * The `uniforms={...}` PROP makes R3F copy each uniform ({...uniform}), which silently breaks sharing.
 */
export const TIME: THREE.IUniform<number> = { value: 0 };
export const CAM_POS: THREE.IUniform<THREE.Vector3> = { value: new THREE.Vector3() };
/** Daylight blend (rig.sky): corridor layers fade out with 1 − uSky, sky layers fade in with uSky. */
export const SKY: THREE.IUniform<number> = { value: 0 };
