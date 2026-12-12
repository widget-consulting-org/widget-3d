'use client';

import { findItem } from '@/content';
import { useUniverse } from '@/store/useUniverse';

export function HoverLabel() {
  const sel = useUniverse((s) => s.sel);
  const hov = findItem(useUniverse((s) => s.hover));
  return (
    <p className="u-hover fade mono" data-show={!!hov && !sel}>
      {hov ? `${hov.num} — ${hov.title.toUpperCase()} · SELECT` : ''}
    </p>
  );
}
