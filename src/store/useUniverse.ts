import { create } from 'zustand';
import { ENV_COUNT } from '@/content';

export type FormKind = '' | 'ok' | 'err';

interface UniverseState {
  /** Environment the camera is nearest to. */
  env: number;
  /** Selected item id (detail panel open). */
  sel: string | null;
  /** Item under the pointer. */
  hover: string | null;
  /** Item focused with the keyboard or the object rail. */
  kbId: string | null;
  /** Environments whose 3D content has been mounted (mounted lazily, then kept). */
  built: boolean[];
  sound: boolean;
  /** Narrow layout (≤ 900px): panels are bottom sheets. */
  sheet: boolean;
  /** W-01 speech bubble. */
  botText: string;
  botOn: boolean;
  /** Guided tour running. */
  tour: boolean;
  /** WebGL support has been checked (client only). */
  glChecked: boolean;
  noGL: boolean;
  hud: { x: string; y: string; z: string; pct: number };
}

export const useUniverse = create<UniverseState>(() => ({
  env: 0,
  sel: null,
  hover: null,
  kbId: null,
  built: Array.from({ length: ENV_COUNT }, (_, i) => i === 0),
  sound: true,
  sheet: false,
  botText: '',
  botOn: false,
  tour: false,
  glChecked: false,
  noGL: false,
  hud: { x: '0.0', y: '1.5', z: '40.0', pct: 0 },
}));

export const markBuilt = (i: number) => {
  const { built } = useUniverse.getState();
  if (built[i]) return;
  const next = built.slice();
  next[i] = true;
  useUniverse.setState({ built: next });
};
