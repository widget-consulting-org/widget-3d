import { defineItems } from './helpers';

export const product = defineItems(5, 'p', [
  ['Edulink', 'A multi-tenant educational management SaaS, designed and owned by Widget Consulting.', 'STATUS', '[ADD CURRENT STATUS AND LAUNCH DETAILS]'],
  ['Multi-tenant architecture', 'One platform serving many institutions, each in its own isolated space with its own branding and configuration.', 'PRINCIPLE', 'Tenant isolation by design'],
  ['Bilingual by design', 'French by default, with full Arabic right-to-left support across the interface.', 'LANGUAGES', 'French, Arabic (RTL)'],
  ['Technology stack', 'The planned foundation for the platform.', 'STACK', 'Next.js, NestJS, PostgreSQL'],
], ([title, body, k, v], i) => ({
  kicker: i === 0 ? 'WIDGET PRODUCT' : `EDULINK 0${i}`, title, body, fields: [{ k, v }],
}));
