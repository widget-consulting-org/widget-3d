import { describe, expect, it } from 'vitest';
import { validateContact } from '@/lib/contact-schema';
import { rateLimit } from '@/lib/rate-limit';

describe('validateContact', () => {
  it('accepts a valid message', () => {
    const r = validateContact({ name: 'Ada', email: 'ada@example.com', message: 'We need a new multi-tenant platform.' });
    expect(r.ok).toBe(true);
  });

  it('reports each invalid field', () => {
    const r = validateContact({ name: 'A', email: 'nope', message: 'short' });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(['email', 'message', 'name']);
  });
});

describe('rateLimit', () => {
  it('blocks the sixth message in the window', () => {
    const t = 1_000_000;
    for (let i = 0; i < 5; i++) expect(rateLimit('ip-a', t + i)).toBe(true);
    expect(rateLimit('ip-a', t + 10)).toBe(false);
    expect(rateLimit('ip-a', t + 11 * 60 * 1000)).toBe(true);
  });
});
