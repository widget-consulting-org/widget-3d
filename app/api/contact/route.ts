import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { validateContact } from '@/lib/contact-schema';
import { rateLimit } from '@/lib/rate-limit';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (!rateLimit(ip)) {
    return NextResponse.json({ error: 'Not sent: too many messages. Try again in a few minutes.' }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Not sent: the request was not valid JSON.' }, { status: 400 });
  }

  const v = validateContact(body);
  if (!v.ok) return NextResponse.json({ error: 'Not sent. Fix the fields above and try again.', errors: v.errors }, { status: 422 });

  // Honeypot filled: pretend success so bots learn nothing.
  if (v.data.company) return NextResponse.json({ ok: true });

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    return NextResponse.json(
      { error: 'Not sent: email delivery is not configured on the server yet. Your message is still in the form.' },
      { status: 503 },
    );
  }

  const { name, email, message } = v.data;
  const { error } = await new Resend(RESEND_API_KEY).emails.send({
    from: CONTACT_FROM_EMAIL,
    to: CONTACT_TO_EMAIL,
    replyTo: email,
    subject: `New project enquiry — ${name}`,
    text: `From: ${name} <${email}>\n\n${message}`,
  });
  if (error) {
    console.error('[contact] resend error', error);
    return NextResponse.json({ error: 'Not sent: the mail service failed. Try again or use the email link below.' }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
