'use client';

import { CONTACT_ENV, ENVIRONMENTS } from '@/content';
import { useUniverse } from '@/store/useUniverse';
import { ContactForm } from './ContactForm';

export function ContactPanel() {
  const show = useUniverse((s) => s.env === CONTACT_ENV && !s.sel);
  const meta = ENVIRONMENTS[CONTACT_ENV];
  return (
    <aside className="panel fade" data-ui aria-label="Contact portal" data-show={show}>
      <p className="mono u-kicker">{meta.kicker}</p>
      <h2 className="u-h2">{meta.title}</h2>
      <p className="u-body">{meta.hint}</p>
      <ContactForm guide />
    </aside>
  );
}
