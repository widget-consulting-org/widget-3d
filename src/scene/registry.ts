import type * as THREE from 'three';

/** A selectable object, registered by <InteractiveObject>. */
export interface Entry {
  id: string;
  env: number;
  group: THREE.Group;
  hit: THREE.Mesh;
  /** World-space rest position (animation offsets are applied around it). */
  base: THREE.Vector3;
  r: number;
}

const entries = new Map<string, Entry>();
let picker: () => string | null = () => null;

export const registry = {
  add(e: Entry) {
    entries.set(e.id, e);
  },
  remove(id: string) {
    entries.delete(id);
  },
  get(id: string | null) {
    return id ? entries.get(id) : undefined;
  },
  hitsOf(env: number): THREE.Object3D[] {
    const out: THREE.Object3D[] = [];
    entries.forEach((e) => e.env === env && out.push(e.hit));
    return out;
  },
  /** CameraRig installs the raycast picker; input handlers call it on click. */
  setPicker(fn: () => string | null) {
    picker = fn;
  },
  pick() {
    return picker();
  },
};
