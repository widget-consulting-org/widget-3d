import { defineItems, pad } from './helpers';

export const method = defineItems(4, 'm', [
  ['Discover', 'We map the problem, the users and the constraints before any code is written.', 'Scope, risks, first architecture sketch'],
  ['Design', 'Interface, data and architecture are shaped together, not one after the other.', 'Prototype, design system, technical plan'],
  ['Build', 'Short iterations, each one ending with working software you can try.', 'Tested increments, code review, continuous integration'],
  ['Ship', 'Release is engineered, not improvised.', 'Deployment pipeline, monitoring, store submission'],
  ['Evolve', 'We stay after launch to measure, maintain and extend.', 'Maintenance, upgrades, new capabilities'],
], ([title, body, get], i) => ({
  kicker: `STAGE ${pad(i + 1)}`, title, body, fields: [{ k: 'WHAT YOU GET', v: get }],
}));
