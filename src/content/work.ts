import { defineItems, pad } from './helpers';

/**
 * SAMPLE PROJECTS — replace with real case studies before launch.
 * Keep `sample: true` until the content is real: the panel then shows a warning badge.
 */
export const work = defineItems(3, 'w', [
  ['Sample A — Multi-tenant management platform', 'Several organisations need one platform with isolated data and their own configuration.', 'A tenant-aware core with role-based access and per-tenant settings.', 'Modular backend, API layer, web dashboard, mobile client', 'TypeScript, React, Node.js, PostgreSQL'],
  ['Sample B — Mobile platform migration', 'An existing mobile app must move to a new OS target without breaking releases.', 'A staged migration with dependency audit, compatibility fixes and regression testing.', 'Cross-platform app shell, native modules, CI release pipeline', 'React Native, Kotlin, Swift, CI/CD'],
  ['Sample C — AI assistant for internal operations', 'Teams lose time answering the same questions from scattered documents.', 'An assistant that retrieves from approved sources and cites what it used.', 'Retrieval pipeline, LLM API layer, permissions, chat interface', 'Python, vector search, LLM API, React'],
], ([title, challenge, solution, architecture, stack], i) => ({
  kicker: `CONSTRUCTION ${pad(i + 1)}`, title, sample: true,
  body: 'Illustrative structure only. No client, testimonial or result is claimed.',
  fields: [
    { k: 'CHALLENGE', v: challenge },
    { k: 'SOLUTION', v: solution },
    { k: 'ARCHITECTURE', v: architecture },
    { k: 'TECHNOLOGY STACK', v: stack },
    { k: 'OUTCOME', v: '[ADD THE REAL, MEASURED OUTCOME]' },
  ],
}));
