import { defineItems, pad } from './helpers';

export const expertise = defineItems(1, 'e', [
  ['Digital Product Engineering', 'End-to-end delivery of digital products, from first prototype to a maintained release.', 'Discovery, UX engineering, delivery, maintenance', 'Small senior team, short iterations, working software at every step'],
  ['Frontend Architecture', 'Interfaces that stay fast and maintainable as the product and the team grow.', 'Component systems, state design, performance, accessibility', 'React and TypeScript foundations with clear boundaries and tests'],
  ['Mobile Development', 'Mobile applications built for the stores and for the long run.', 'Cross-platform apps, native modules, platform migrations', 'One codebase where it fits, native code where it matters'],
  ['Backend & API Engineering', 'Services and APIs designed around the data and the people who integrate with them.', 'API design, data modelling, integrations, multi-tenant platforms', 'Documented contracts, observability and security from day one'],
  ['AI & Intelligent Automation', 'AI placed where it removes real work: agents, assistants and automated pipelines.', 'LLM integration, agents, retrieval, workflow automation', 'Evaluate first, ship behind guardrails, measure in production'],
  ['Technology Consulting', 'Independent advice on architecture, stack choices and delivery, without vendor bias.', 'Audits, architecture reviews, technical roadmaps, team support', 'Clear written recommendations your team can act on'],
], ([title, body, covers, how], i) => ({
  kicker: `CAPABILITY ${pad(i + 1)}`, title, body,
  fields: [{ k: 'WHAT IT COVERS', v: covers }, { k: 'HOW WE WORK', v: how }],
}));
