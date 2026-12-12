'use client';

import { ENV_COUNT, SKY_ENV } from '@/content';
import { pad } from '@/content/helpers';
import { toggleSound } from '@/input/actions';
import { useUniverse } from '@/store/useUniverse';
import { Speaker } from './icons';

export function HUD() {
  const env = useUniverse((s) => s.env);
  const hud = useUniverse((s) => s.hud);
  const on = useUniverse((s) => s.sound);
  return (
    <footer className="u-footer mono" data-solid={env === SKY_ENV}>
      <p>MOVE TO EXPLORE THE UNIVERSE</p>
      <div className="u-footer-right">
        <button data-ui className="u-plain u-sound" onClick={toggleSound} aria-pressed={on}>
          <Speaker color={on ? 'var(--orange)' : 'var(--muted)'} />
          {on ? 'SOUND ON' : 'SOUND OFF'}
        </button>
        <p className="wide">
          X {hud.x} &nbsp; Y {hud.y} &nbsp; Z {hud.z}
        </p>
        <p className="u-strong">
          {pad(env + 1)} / {pad(ENV_COUNT)}
        </p>
        <div aria-hidden="true" className="u-bar">
          <div style={{ width: `${hud.pct}%` }} />
        </div>
      </div>
    </footer>
  );
}
