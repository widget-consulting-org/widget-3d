/**
 * Mutable, per-frame navigation state. Deliberately NOT React state:
 * it changes 60 times a second and is read inside useFrame.
 * Anything the HTML overlay must display lives in useUniverse instead.
 */
export interface DragState {
  x: number;
  y: number;
  lx: number;
  ly: number;
  moved: number;
  touch: boolean;
}

export const rig = {
  /** Scene running (WebGL started). False means the HTML fallback drives navigation. */
  ready: false,
  /** Where travel is heading (0…8, fractional while scrolling) and where the camera is. */
  target: 0,
  p: 0,
  /** Focus blend towards the selected object, 0…1. */
  f: 0,
  clock: 0,
  /** Daylight blend past the portal: 0 in the corridor, 1 in the open sky (eased). */
  sky: 0,
  lastInput: 0,
  down: null as DragState | null,
  /** Pointer in normalised device coordinates. */
  ptr: { x: 0, y: 0 },
  ptrDirty: false,
  touch: false,
  overUI: false,
  yawT: 0,
  pitchT: 0,
  coreSpin: 0,
  /** Smoothed pointer (CameraRig), also used by the guide to look where you look. */
  sm: { x: 0, y: 0 },
  /* --- W-01 guide --- */
  /** Seconds of "talking" animation left. */
  talkT: 0,
  /** Head spin after a tap (radians, decays). */
  botSpin: 0,
  lastSay: 0,
  /** Time (ms) after which the new environment's line is spoken; 0 = nothing pending. */
  envSay: 0,
  /** Guided tour: object index presented in the current zone, seconds waited, seconds needed. */
  tourIdx: -1,
  tourWait: 0,
  tourNeed: 2.5,
  wheelAcc: 0,
  wheelLock: 0,
  reduce: false,
  lite: false,
};
