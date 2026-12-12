import { GUIDE } from '@/content';
import { sound } from '@/lib/audio';
import { rig } from '@/store/rig';
import { useUniverse } from '@/store/useUniverse';

let hideT: ReturnType<typeof setTimeout> | undefined;

/**
 * W-01 says a line: speech bubble, talking animation, a chime and, unless `quiet`,
 * the browser's speech synthesis (only once sound is on and unlocked by a gesture).
 */
export function say(text: string, quiet = false) {
  if (!text) return;
  rig.talkT = Math.min(6, 1.4 + text.length * 0.05);
  rig.lastSay = performance.now();
  clearTimeout(hideT);
  hideT = setTimeout(() => useUniverse.setState({ botOn: false }), 2600 + text.length * 60);
  useUniverse.setState({ botText: text, botOn: true });
  sound.sfx('talk');
  if (quiet || !useUniverse.getState().sound || !sound.running) return;
  try {
    const ss = window.speechSynthesis;
    if (!ss) return;
    ss.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(GUIDE.name, GUIDE.spokenName));
    const v = pickVoice();
    if (v) {
      u.voice = v;
      u.lang = v.lang;
    } else u.lang = 'en-US';
    u.rate = 0.96;
    ss.speak(u);
  } catch {
    /* no speech engine: the bubble still shows the line */
  }
}

export function stopSpeech() {
  try {
    window.speechSynthesis?.cancel();
  } catch {
    /* nothing speaking */
  }
}

export function clearSpeech() {
  clearTimeout(hideT);
  stopSpeech();
}

/** The most natural English voice this browser offers (neural / natural voices first). */
function pickVoice(): SpeechSynthesisVoice | null {
  let voices: SpeechSynthesisVoice[] = [];
  try {
    voices = window.speechSynthesis.getVoices() || [];
  } catch {
    return null;
  }
  let best: SpeechSynthesisVoice | null = null;
  let top = -1;
  for (const v of voices) {
    if (!/^en/i.test(v.lang || '')) continue;
    const n = v.name || '';
    let sc = 0;
    if (/natural|neural/i.test(n)) sc += 6;
    if (/google (us|uk) english/i.test(n)) sc += 4;
    if (/aria|jenny|ava|samantha|allison|serena|sonia|libby|emma/i.test(n)) sc += 3;
    if (/enhanced|premium/i.test(n)) sc += 2;
    if (v.localService === false) sc += 1;
    if (/en[-_]US/i.test(v.lang)) sc += 1;
    if (/compact|espeak|novelty/i.test(n)) sc -= 4;
    if (sc > top) {
      top = sc;
      best = v;
    }
  }
  return best;
}
