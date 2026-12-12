'use client';

import { itemsOf } from '@/content';
import { select } from '@/input/actions';
import { useUniverse } from '@/store/useUniverse';

/** Keyboard- and screen-reader-friendly list of the objects in the current environment. */
export function ObjectRail() {
  const env = useUniverse((s) => s.env);
  const sel = useUniverse((s) => s.sel);
  const hover = useUniverse((s) => s.hover);
  const kbId = useUniverse((s) => s.kbId);
  const items = sel ? [] : itemsOf(env);
  return (
    <div className="rail" data-ui>
      {items.map((it) => {
        const on = kbId === it.id || hover === it.id;
        return (
          <button
            key={it.id}
            className="u-rail-btn"
            data-on={on}
            aria-label={it.title}
            onClick={() => select(it.id)}
            onFocus={() => useUniverse.setState({ kbId: it.id })}
            onBlur={() => useUniverse.getState().kbId === it.id && useUniverse.setState({ kbId: null })}
          >
            <span className="mono u-num">{it.num}</span>
            <span className="wide">{it.title}</span>
          </button>
        );
      })}
    </div>
  );
}
