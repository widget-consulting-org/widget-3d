'use client';

import { CONTACT_ENV, GUIDE } from '@/content';
import { useUniverse } from '@/store/useUniverse';

/**
 * W-01's speech bubble. Placed next to where the robot flies:
 * clear of the detail/contact panel and of the hero text. On small screens an open
 * panel is a bottom sheet up to 58% tall, so the bubble sits above it.
 */
export function GuideBubble() {
  const text = useUniverse((s) => s.botText);
  const on = useUniverse((s) => s.botOn);
  const sheet = useUniverse((s) => s.sheet);
  const env = useUniverse((s) => s.env);
  const sel = useUniverse((s) => s.sel);
  const panel = !!sel || env === CONTACT_ENV;
  const high = panel || env === 0;
  const style = sheet
    ? panel
      ? { left: '12px', right: '12px', top: 'auto', bottom: 'calc(58% + 24px)', maxWidth: 'none' }
      : { right: high ? '36%' : '12px', top: high ? '31%' : 'auto', bottom: high ? 'auto' : '31%', maxWidth: '60%' }
    : { right: panel ? '32%' : '5%', top: 'auto', bottom: panel ? '38%' : '47%', maxWidth: '300px' };
  return (
    <div className="u-bubble fade" role="status" data-show={on} style={style}>
      <p className="mono u-bubble-name">
        <span aria-hidden="true" className="u-bars">
          <span className="vb" />
          <span className="vb" style={{ animationDelay: '.15s' }} />
          <span className="vb" style={{ animationDelay: '.3s' }} />
          <span className="vb" style={{ animationDelay: '.45s' }} />
        </span>
        {GUIDE.name} / AI GUIDE
      </p>
      <p className="u-bubble-text">{text}</p>
    </div>
  );
}
