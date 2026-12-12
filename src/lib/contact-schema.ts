import { z } from 'zod';

/** Shared by the contact form (client) and /api/contact (server). */
export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Enter your name.').max(120),
  email: z.string().trim().pipe(z.email('Enter a valid email address.').max(200)),
  message: z.string().trim().min(20, 'Describe the project in at least 20 characters.').max(5000),
  /** Honeypot: real people never fill it. */
  company: z.string().max(0).optional().or(z.literal('')),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactErrors = Partial<Record<'name' | 'email' | 'message', string>>;

export function validateContact(input: unknown): { ok: true; data: ContactInput } | { ok: false; errors: ContactErrors } {
  const r = contactSchema.safeParse(input);
  if (r.success) return { ok: true, data: r.data };
  const errors: ContactErrors = {};
  for (const issue of r.error.issues) {
    const k = issue.path[0];
    if ((k === 'name' || k === 'email' || k === 'message') && !errors[k]) errors[k] = issue.message;
  }
  return { ok: false, errors };
}
