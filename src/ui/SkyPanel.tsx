'use client';

import { CONTACT_ENV, ENVIRONMENTS, SKY_ENV } from '@/content';
import { go } from '@/input/actions';
import { useUniverse } from '@/store/useUniverse';

/** End screen past the portal. Dark text on the daylight sky. */
export function SkyPanel() {
  const show = useUniverse((s) => s.env === SKY_ENV && !s.sel);
  const meta = ENVIRONMENTS[SKY_ENV];
  return (
    <section className="u-sky fade" aria-label="Open sky" data-show={show}>
      <p className="mono u-kicker">{meta.kicker}</p>
      <h2 className="u-sky-title">{meta.title}</h2>
      <p className="u-sky-text">{meta.hint}</p>
      <div className="u-sky-actions" data-ui>
        <button className="u-sky-primary mono" onClick={() => go(CONTACT_ENV)}>
          START A PROJECT
        </button>
        <button className="u-sky-secondary mono" onClick={() => go(0)}>
          RETURN TO THE ENTRANCE
        </button>
      </div>
    </section>
  );
}
