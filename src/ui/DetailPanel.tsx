'use client';

import { findItem } from '@/content';
import { back } from '@/input/actions';
import { useUniverse } from '@/store/useUniverse';
import { ArrowBack } from './icons';

export function DetailPanel() {
  const sel = findItem(useUniverse((s) => s.sel));
  return (
    <aside className="panel fade" data-ui aria-label="Selected object" data-show={!!sel}>
      {sel && (
        <>
          {sel.sample && <p className="mono u-badge">SAMPLE PROJECT — REPLACE WITH REAL CONTENT</p>}
          <p className="mono u-kicker">{sel.kicker}</p>
          <h2 className="u-panel-title">{sel.title}</h2>
          <p className="u-body">{sel.body}</p>
          <dl className="u-fields">
            {sel.fields.map((f) => (
              <div key={f.k}>
                <dt className="mono">{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
          <button className="u-ghost mono" onClick={() => back()}>
            <ArrowBack />
            BACK TO THE UNIVERSE
          </button>
        </>
      )}
    </aside>
  );
}
