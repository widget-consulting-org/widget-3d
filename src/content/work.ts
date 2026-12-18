import { defineItems, pad } from './helpers';

/** Case studies: real Widget Consulting projects. Outcomes state delivery status only, never invented metrics. */
export const work = defineItems(3, 'w', [
  [
    'Batima ERP — construction management',
    'One ERP for a construction company: sites, quotes and invoices, stock, HR and finance.',
    'A construction company ran its sites, quotes, invoices, stock, staff and finance in separate tools, and its time clock only lived on the office network.',
    'One ERP for all of it, first as a Windows desktop app, now moving to a single web server. The ZKTeco time clock pushes each punch straight to the server, with no PC on site.',
    'React web app, NestJS server for the pages, the API and the time-clock endpoint, PostgreSQL, Docker Compose on a VPS behind Caddy',
    'TypeScript, React, Vite, Tailwind, NestJS, Prisma, PostgreSQL',
    'Desktop version in production at the client; the web version is in progress.',
  ],
  [
    'GEM ERP — electric motorcycle assembly',
    'ERP and CRM for a company that imports parts, assembles electric motorcycles and sells them.',
    'The company has to follow every part from import to invoice and know what each finished motorcycle really cost and earned.',
    'A multi-company ERP and CRM: purchasing and imports, stock with serial numbers, bills of materials and assembly orders, sales, invoicing, cheques and drafts, finance and dashboards. Built generic, so other companies can run it too.',
    'Turborepo monorepo: NestJS API, Next.js web app, Electron desktop shell for local printing, shared database, types, validation and UI packages',
    'TypeScript, NestJS, Next.js, React, Electron, Prisma, PostgreSQL',
    'Modules M00 to M22 delivered: the full cycle from goods receipt to printed invoice and profit and loss.',
  ],
  [
    'Football Intelligence Lab',
    'A coaching platform where coaches design, animate and explain tactics with their own squad.',
    'Coaches explain tactics with static drawings that do not move and are not tied to their own players.',
    'An animated tactical board, in 2D and 3D, built on their own squad. A deterministic tactical engine gives the board and the future AI coach the same facts.',
    'Three repositories: Next.js web app, multi-tenant NestJS API for clubs, and a pure TypeScript engine shared by both as versioned releases',
    'TypeScript, Next.js, React, Zustand, NestJS, Prisma, PostgreSQL',
    'Tactical board with timeline, undo and 3D view working; the AI coach is next.',
  ],
], ([title, body, challenge, solution, architecture, stack, outcome], i) => ({
  kicker: `CONSTRUCTION ${pad(i + 1)}`, title, body,
  fields: [
    { k: 'CHALLENGE', v: challenge },
    { k: 'SOLUTION', v: solution },
    { k: 'ARCHITECTURE', v: architecture },
    { k: 'TECHNOLOGY STACK', v: stack },
    { k: 'OUTCOME', v: outcome },
  ],
}));
