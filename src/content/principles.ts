import { defineItems, pad } from './helpers';

export const principles = defineItems(7, 'r', [
  ['Independent', 'No vendor ties. Recommendations follow the problem, not a partnership.', 'Stack choices are argued in writing, with the trade-offs stated'],
  ['Engineering-led', 'The people who scope the work are the people who build it.', 'You talk to engineers from the first call'],
  ['Built to last', 'Readable code, documented decisions and a clean handover.', 'Your team can run and extend what we deliver'],
], ([title, body, practice], i) => ({
  kicker: `PRINCIPLE ${pad(i + 1)}`, title, body, fields: [{ k: 'IN PRACTICE', v: practice }],
}));
