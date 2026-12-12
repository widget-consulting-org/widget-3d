'use client';

import { ENVIRONMENTS } from '@/content';
import { useUniverse } from '@/store/useUniverse';
import { ObjectRail } from './ObjectRail';

/** Caption for environments 1–7, with the list of selectable objects underneath. */
export function EnvCaption() {
  const env = useUniverse((s) => s.env);
  const sel = useUniverse((s) => s.sel);
  const show = !sel && env >= 1 && env <= 7;
  const meta = ENVIRONMENTS[env];
  return (
    <section className="u-caption fade" aria-label="Current environment" data-show={show}>
      {show && (
        <div>
          <p className="mono u-kicker" style={{ color: meta.accent === 'cyan' ? 'var(--cyan)' : 'var(--orange)' }}>
            {meta.kicker}
          </p>
          <h2 className="u-h2">{meta.title}</h2>
          <p className="wide u-hint">{meta.hint}</p>
        </div>
      )}
      <ObjectRail />
    </section>
  );
}
