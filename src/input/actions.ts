import { findItem, GUIDE, itemsOf, LAST_ENV } from '@/content';
import { say, stopSpeech } from '@/guide/speech';
import { sound } from '@/lib/audio';
import { clamp } from '@/lib/math';
import { rig } from '@/store/rig';
import { markBuilt, useUniverse } from '@/store/useUniverse';

/** Id the picker returns for the W-01 guide robot. */
export const BOT_ID = 'bot';

/** Travel to an environment. Works with or without WebGL. Taking the controls ends the tour. */
export function go(i: number) {
  sound.unlock();
  stopTour(false);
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

export function select(id: string, fromTour = false) {
  if (id === BOT_ID) return botTap();
  if (!fromTour) stopTour(false);
  const it = findItem(id);
  if (!it) return;
  rig.target = it.env;
  markBuilt(it.env);
  sound.sfx('select');
  useUniverse.setState({ sel: id, hover: null });
  say(fromTour ? `${it.title}. ${it.body}` : GUIDE.selected(it.title, it.sample));
}

export function back(fromTour = false) {
  if (!fromTour) stopTour(false);
  if (useUniverse.getState().sel) {
    sound.sfx('back');
    if (!fromTour) say(GUIDE.back, true);
  }
  useUniverse.setState({ sel: null });
}

export function toggleSound() {
  const on = !useUniverse.getState().sound;
  sound.setEnabled(on);
  if (!on) stopSpeech();
  useUniverse.setState({ sound: on });
}

/* ---------- W-01 guide ---------- */

let tipN = 0;

/** Tapping the robot: it spins its head and gives a hint. */
export function botTap() {
  const { env } = useUniverse.getState();
  const tips = [env < LAST_ENV ? GUIDE.nextStop(GUIDE.zoneNames[env + 1]) : GUIDE.lastStop, ...GUIDE.tips];
  rig.botSpin = Math.PI * 2;
  say(tips[tipN % tips.length]);
  tipN++;
}

/** Guided tour: W-01 leads from zone to zone, presents each object, waits, then moves on. */
export function startTour() {
  sound.unlock();
  if (!rig.ready) return go(1);
  const { sel, env } = useUniverse.getState();
  if (sel) back(true);
  rig.tourWait = 0;
  rig.tourIdx = -1;
  rig.tourNeed = 2.5;
  useUniverse.setState({ tour: true });
  if (env >= LAST_ENV) rig.target = 0;
  else if (env === 0) rig.target = 1;
  rig.lastInput = performance.now();
  say(GUIDE.tourStart);
}

export function stopTour(tell: boolean) {
  if (!useUniverse.getState().tour) return;
  useUniverse.setState({ tour: false });
  if (tell) say(GUIDE.tourStopped, true);
}

export function toggleTour() {
  if (useUniverse.getState().tour) stopTour(true);
  else startTour();
}

/** Called by CameraRig when the tour has waited long enough at the current step. */
export function tourStep(now: number) {
  const { env, sel } = useUniverse.getState();
  const its = itemsOf(env);
  rig.tourIdx++;
  if (rig.tourIdx < its.length) {
    const it = its[rig.tourIdx];
    select(it.id, true);
    rig.tourNeed = 3.2 + (it.title.length + it.body.length) * 0.065;
    return;
  }
  if (sel) {
    back(true);
    rig.tourNeed = 1.3;
    return;
  }
  if (env < LAST_ENV) {
    rig.target = env + 1;
    rig.lastInput = now;
    rig.tourNeed = 2.5;
  } else {
    useUniverse.setState({ tour: false });
    say(GUIDE.tourEnd);
  }
}
