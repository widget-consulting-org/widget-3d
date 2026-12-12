/**
 * Synthesised sound (Web Audio): a low drone, wind that follows travel speed,
 * and short UI tones. Nothing is loaded from the network.
 * The context starts on the first user gesture (browser autoplay rules).
 */
type Sfx = 'hover' | 'select' | 'back' | 'env' | 'error' | 'sent' | 'talk';

class SoundEngine {
  private ac: AudioContext | null = null;
  private out: GainNode | null = null;
  private windG: GainNode | null = null;
  private windF: BiquadFilterNode | null = null;
  enabled = true;
  reduce = false;

  /** True once a user gesture has started the audio context. */
  get running() {
    return !!this.ac && this.ac.state === 'running';
  }

  unlock(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ac) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      try {
        const ac = new AC();
        const out = ac.createGain();
        out.gain.value = 0.55;
        out.connect(ac.destination);
        // drone
        const lp = ac.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 170;
        lp.Q.value = 1.2;
        const dg = ac.createGain();
        dg.gain.value = 0;
        dg.gain.setTargetAtTime(0.085, ac.currentTime, 1.5);
        lp.connect(dg);
        dg.connect(out);
        ([[55, 'sawtooth'], [55.4, 'sawtooth'], [82.6, 'triangle'], [110, 'sine']] as const).forEach(([f, type]) => {
          const o = ac.createOscillator();
          o.type = type;
          o.frequency.value = f;
          o.connect(lp);
          o.start();
        });
        // wind
        const buf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
        const ch = buf.getChannelData(0);
        for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
        const ns = ac.createBufferSource();
        ns.buffer = buf;
        ns.loop = true;
        const bp = ac.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 320;
        bp.Q.value = 0.7;
        const wg = ac.createGain();
        wg.gain.value = 0;
        ns.connect(bp);
        bp.connect(wg);
        wg.connect(out);
        ns.start();
        this.ac = ac;
        this.out = out;
        this.windG = wg;
        this.windF = bp;
      } catch {
        return null;
      }
    }
    if (this.ac.state === 'suspended') void this.ac.resume();
    return this.ac;
  }

  setEnabled(on: boolean) {
    this.enabled = on;
    if (on) this.unlock();
    if (this.out && this.ac) this.out.gain.setTargetAtTime(on ? 0.55 : 0, this.ac.currentTime, 0.08);
  }

  private tone(f: number, f2: number, dur: number, type: OscillatorType, vol: number, delay = 0) {
    const ac = this.ac;
    if (!ac || !this.out || !this.enabled) return;
    const t = ac.currentTime + delay;
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (f2 !== f) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(this.out);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  sfx(name: Sfx, n = 0) {
    if (!this.ac || this.ac.state !== 'running') return;
    switch (name) {
      case 'hover':
        return this.tone(1180, 1560, 0.09, 'sine', 0.05);
      case 'select':
        this.tone(110, 48, 0.5, 'sine', 0.3);
        this.tone(660, 660, 0.35, 'triangle', 0.09);
        return this.tone(990, 990, 0.5, 'triangle', 0.07, 0.09);
      case 'back':
        this.tone(740, 370, 0.3, 'triangle', 0.08);
        return this.tone(90, 60, 0.3, 'sine', 0.16);
      case 'env': {
        const base = [220, 247, 294, 330, 349, 370, 392, 415, 440, 523][n] ?? 220;
        this.tone(base, base, 1.4, 'sine', 0.07);
        this.tone(base * 1.5, base * 1.5, 1.6, 'sine', 0.045, 0.12);
        return this.tone(base * 2, base * 2, 1.8, 'triangle', 0.03, 0.24);
      }
      case 'error':
        this.tone(196, 185, 0.22, 'square', 0.035);
        return this.tone(147, 139, 0.3, 'square', 0.035, 0.16);
      case 'talk':
        this.tone(587, 587, 0.5, 'sine', 0.05);
        this.tone(880, 880, 0.7, 'sine', 0.04, 0.09);
        return this.tone(1760, 1760, 0.5, 'sine', 0.012, 0.09);
      case 'sent':
        this.tone(523, 523, 0.3, 'triangle', 0.08);
        return this.tone(784, 784, 0.5, 'triangle', 0.08, 0.14);
    }
  }

  /** Called every frame with the current travel speed. */
  wind(speed: number) {
    if (!this.ac || !this.windG || !this.windF) return;
    const t = this.ac.currentTime;
    const v = this.enabled && !this.reduce ? Math.min(0.16, speed * 0.3) : 0;
    this.windG.gain.setTargetAtTime(v, t, 0.2);
    this.windF.frequency.setTargetAtTime(280 + Math.min(1, speed) * 1300, t, 0.25);
  }

  dispose() {
    if (this.ac) void this.ac.close().catch(() => undefined);
    this.ac = null;
    this.out = this.windG = this.windF = null;
  }
}

export const sound = new SoundEngine();
