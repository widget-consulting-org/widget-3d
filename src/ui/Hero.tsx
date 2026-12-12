'use client';

import { ENVIRONMENTS, SITE } from '@/content';
import { startTour } from '@/input/actions';
import { useUniverse } from '@/store/useUniverse';
import { Arrow } from './icons';

export function Hero() {
  const show = useUniverse((s) => s.env === 0 && !s.sel);
  return (
    <section className="u-hero fade" aria-label="Entrance" data-show={show}>
      <p className="mono u-eyebrow">WIDGET CONSULTING</p>
      <h1 className="u-h1">{ENVIRONMENTS[0].title}</h1>
      <p className="u-lede">{SITE.tagline}</p>
      <button className="u-cta mono" onClick={startTour}>
        <span>ENTER THE UNIVERSE</span>
        <Arrow />
      </button>
    </section>
  );
}
