import { findItem, LAST_ENV } from '@/content';
import { sound } from '@/lib/audio';
import { clamp } from '@/lib/math';
import { rig } from '@/store/rig';
import { markBuilt, useUniverse } from '@/store/useUniverse';

/** Travel to an environment. Works with or without WebGL. */
export function go(i: number) {
  sound.unlock();
  if (useUniverse.getState().sel) back();
  const env = clamp(Math.round(i), 0, LAST_ENV);
  if (!rig.ready) {
    // HTML fallback: no camera, switch the overlay directly.
    useUniverse.setState({ env, kbId: null, hover: null });
    return;
  }
  rig.target = env;
  rig.lastInput = performance.now();
}

export function select(id: string) {
  const it = findItem(id);
  if (!it) return;
  rig.target = it.env;
  markBuilt(it.env);
  sound.sfx('select');
  useUniverse.setState({ sel: id, hover: null });
}

export function back() {
  if (useUniverse.getState().sel) sound.sfx('back');
  useUniverse.setState({ sel: null });
}

export function toggleSound() {
  const on = !useUniverse.getState().sound;
  sound.setEnabled(on);
  useUniverse.setState({ sound: on });
}
