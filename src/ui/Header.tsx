'use client';

import Link from 'next/link';
import { ENVIRONMENTS, HOME, SKY_ENV } from '@/content';
import { go } from '@/input/actions';
import { useUniverse } from '@/store/useUniverse';

export function Header() {
  const env = useUniverse((s) => s.env);
  return (
    <header data-ui className="u-header mono" data-solid={env === SKY_ENV}>
      <button className="u-plain" onClick={() => go(0)} aria-label="Widget Consulting, back to the entrance">
        <span className="u-strong">WIDGET</span> <span className="u-clay">/</span> <span className="u-muted">CONSULTING</span>
      </button>
      <Link href="/" className="u-plain u-back">
        {HOME.backToSite}
      </Link>
      <nav aria-label="Environments" className="u-nav">
        {ENVIRONMENTS.slice(1).map((m) => (
          <button
            key={m.id}
            className="u-plain"
            aria-current={env === m.id ? 'location' : undefined}
            style={{ color: env === m.id ? 'var(--orange)' : 'var(--nav)' }}
            onClick={() => go(m.id)}
          >
            {m.nav}
          </button>
        ))}
      </nav>
    </header>
  );
}
