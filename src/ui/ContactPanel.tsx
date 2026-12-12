'use client';

import { useId, useState } from 'react';
import type { FormEvent } from 'react';
import { CONTACT_ENV, ENVIRONMENTS, GUIDE, SITE } from '@/content';
import { say } from '@/guide/speech';
import { sound } from '@/lib/audio';
import { validateContact, type ContactErrors } from '@/lib/contact-schema';
import { useUniverse } from '@/store/useUniverse';

type Status = { kind: '' | 'ok' | 'err'; text: string };

export function ContactPanel() {
  const show = useUniverse((s) => s.env === CONTACT_ENV && !s.sel);
  const id = useId();
  const [form, setForm] = useState({ name: '', email: '', message: '', company: '' });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>({ kind: '', text: '' });
  const [sending, setSending] = useState(false);
  const meta = ENVIRONMENTS[CONTACT_ENV];

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (sending) return;
    const v = validateContact(form);
    if (!v.ok) {
      sound.sfx('error');
      say(GUIDE.formInvalid);
      setErrors(v.errors);
      setStatus({ kind: 'err', text: 'Not sent. Fix the fields above and try again.' });
      return;
    }
    setErrors({});
    setSending(true);
    setStatus({ kind: '', text: 'Sending…' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(v.data),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (res.ok) {
        sound.sfx('sent');
        setForm({ name: '', email: '', message: '', company: '' });
        setStatus({ kind: 'ok', text: 'Message sent. We will reply by email.' });
      } else {
        sound.sfx('error');
        if (res.status === 503) say(GUIDE.formNotConnected);
        setStatus({ kind: 'err', text: body.error ?? `Not sent: the server answered ${res.status}. Try again or use the email link below.` });
      }
    } catch {
      sound.sfx('error');
      setStatus({ kind: 'err', text: 'Not sent: the server could not be reached. Try again or use the email link below.' });
    } finally {
      setSending(false);
    }
  }

  return (
    <aside className="panel fade" data-ui aria-label="Contact portal" data-show={show}>
      <p className="mono u-kicker">{meta.kicker}</p>
      <h2 className="u-h2">{meta.title}</h2>
      <p className="u-body">{meta.hint}</p>
      <form onSubmit={submit} noValidate className="u-form">
        <Field id={`${id}-name`} label="NAME" error={errors.name}>
          <input id={`${id}-name`} type="text" autoComplete="name" value={form.name} onChange={set('name')} aria-invalid={!!errors.name} />
        </Field>
        <Field id={`${id}-email`} label="EMAIL" error={errors.email}>
          <input id={`${id}-email`} type="email" autoComplete="email" value={form.email} onChange={set('email')} aria-invalid={!!errors.email} />
        </Field>
        <Field id={`${id}-msg`} label="PROJECT DESCRIPTION" error={errors.message}>
          <textarea id={`${id}-msg`} rows={4} value={form.message} onChange={set('message')} aria-invalid={!!errors.message} />
        </Field>
        {/* honeypot: hidden from people, filled by bots */}
        <input className="u-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.company} onChange={set('company')} name="company" />
        <button type="submit" className="u-submit mono" disabled={sending}>
          {sending ? 'SENDING…' : 'SEND MESSAGE'}
        </button>
        <p role="status" className="u-status" style={{ color: status.kind === 'ok' ? 'var(--cyan)' : 'var(--orange)' }}>
          {status.text}
        </p>
      </form>
      <p className="mono u-links">
        <a href={SITE.contactEmail ? `mailto:${SITE.contactEmail}` : '#'}>{SITE.contactEmail || '[YOUR EMAIL]'}</a>
        <a href={SITE.linkedinUrl || '#'} target="_blank" rel="noreferrer">
          {SITE.linkedinUrl ? 'LINKEDIN' : '[YOUR LINKEDIN]'}
        </a>
      </p>
    </aside>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="u-field">
      <label htmlFor={id} className="mono">
        {label}
      </label>
      {children}
      <p role="alert" className="u-error">
        {error}
      </p>
    </div>
  );
}
