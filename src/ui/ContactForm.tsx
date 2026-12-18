'use client';

import Link from 'next/link';
import { useId, useState } from 'react';
import type { FormEvent } from 'react';
import { CONTACT_FORM as T, GUIDE, PRIVACY, SITE } from '@/content';
import { say } from '@/guide/speech';
import { sound } from '@/lib/audio';
import { validateContact, type ContactErrors } from '@/lib/contact-schema';

type Status = { kind: '' | 'ok' | 'err'; text: string };

/** Contact form + direct links. `guide`: W-01 and sound react to it (3D universe only). */
export function ContactForm({ guide = false }: { guide?: boolean }) {
  const id = useId();
  const [form, setForm] = useState({ name: '', email: '', message: '', company: '' });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>({ kind: '', text: '' });
  const [sending, setSending] = useState(false);

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const fail = (text: string) => {
    if (guide) sound.sfx('error');
    setStatus({ kind: 'err', text });
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (sending) return;
    const v = validateContact(form);
    if (!v.ok) {
      if (guide) say(GUIDE.formInvalid);
      setErrors(v.errors);
      return fail(T.invalid);
    }
    setErrors({});
    setSending(true);
    setStatus({ kind: '', text: T.sending });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(v.data),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (res.ok) {
        if (guide) sound.sfx('sent');
        setForm({ name: '', email: '', message: '', company: '' });
        setStatus({ kind: 'ok', text: T.sent });
      } else {
        if (guide && res.status === 503) say(GUIDE.formNotConnected);
        fail(body.error ?? T.serverError(res.status));
      }
    } catch {
      fail(T.unreachable);
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <form onSubmit={submit} noValidate className="u-form">
        <Field id={`${id}-name`} label={T.name} error={errors.name}>
          <input id={`${id}-name`} type="text" autoComplete="name" value={form.name} onChange={set('name')} aria-invalid={!!errors.name} />
        </Field>
        <Field id={`${id}-email`} label={T.email} error={errors.email}>
          <input id={`${id}-email`} type="email" autoComplete="email" value={form.email} onChange={set('email')} aria-invalid={!!errors.email} />
        </Field>
        <Field id={`${id}-msg`} label={T.message} error={errors.message}>
          <textarea id={`${id}-msg`} rows={4} value={form.message} onChange={set('message')} aria-invalid={!!errors.message} />
        </Field>
        {/* honeypot: hidden from people, filled by bots */}
        <input className="u-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.company} onChange={set('company')} name="company" />
        <button type="submit" className="u-submit mono" disabled={sending}>
          {sending ? T.sendingButton : T.submit}
        </button>
        <p className="u-privacy">
          {T.privacy} <Link href={PRIVACY.path}>{T.privacyLink}</Link>
        </p>
        <p role="status" className="u-status" style={{ color: status.kind === 'ok' ? 'var(--cyan)' : 'var(--orange)' }}>
          {status.text}
        </p>
      </form>
      <p className="mono u-links">
        <a href={SITE.contactEmail ? `mailto:${SITE.contactEmail}` : '#'}>{SITE.contactEmail || T.emailMissing}</a>
        <a href={SITE.linkedinUrl || '#'} target="_blank" rel="noreferrer">
          {SITE.linkedinUrl ? T.linkedin : T.linkedinMissing}
        </a>
      </p>
    </>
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
