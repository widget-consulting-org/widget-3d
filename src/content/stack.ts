import { defineItems, pad } from './helpers';

export const stack = defineItems(6, 's', [
  ['Web & frontend', 'The interface layer: fast, accessible and built from reusable components.', 'React, Next.js, TypeScript'],
  ['Mobile', 'One codebase where it fits, native modules where the platform demands it.', 'React Native, Android and iOS targets'],
  ['Backend & data', 'Structured services over a relational core.', 'NestJS, Node.js, PostgreSQL'],
  ['AI & automation', 'Models connected to real systems through explicit interfaces.', 'LLM APIs, agents, retrieval pipelines'],
  ['Delivery', 'The path from a commit to a running release.', 'CI/CD, monitoring, store releases'],
], ([title, body, tech], i) => ({
  kicker: `CLUSTER ${pad(i + 1)}`, title, body, fields: [{ k: 'TECHNOLOGIES', v: tech }],
}));
