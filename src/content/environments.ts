import type { EnvMeta } from './types';

/** Captions and navigation labels, one per station. Index = EnvId. */
export const ENVIRONMENTS: EnvMeta[] = [
  { id: 0, nav: 'WIDGET', kicker: '01 / ENTRANCE', title: 'WE ENGINEER WHAT COMES NEXT.', hint: '', accent: 'orange' },
  { id: 1, nav: 'EXPERTISE', kicker: '02 / ENGINEERING UNIVERSE', title: 'Six capabilities, one engineering practice.', hint: 'Select an object to travel to it.', accent: 'orange' },
  { id: 2, nav: 'INTELLIGENCE', kicker: '03 / AI INTELLIGENCE CORE', title: 'Intelligence, wired into the product.', hint: 'Drag to turn the core. Select a data node to inspect it.', accent: 'cyan' },
  { id: 3, nav: 'WORK', kicker: '04 / DIGITAL CONSTRUCTIONS', title: 'Structures we build.', hint: 'Sample projects only: editable placeholders until real work is supplied.', accent: 'orange' },
  { id: 4, nav: 'METHOD', kicker: '05 / DELIVERY METHOD', title: 'Five gates from idea to release.', hint: 'Each marker is a stage. Keep travelling to fly through the gates.', accent: 'orange' },
  { id: 5, nav: 'PRODUCT', kicker: '06 / PRODUCT LAB', title: 'Edulink, built in-house.', hint: 'Our own multi-tenant platform for educational management.', accent: 'cyan' },
  { id: 6, nav: 'STACK', kicker: '07 / TECHNOLOGY CONSTELLATION', title: 'The stack, mapped.', hint: 'Five clusters of tools we build with. Select one to see what is in it.', accent: 'cyan' },
  { id: 7, nav: 'PRINCIPLES', kicker: '08 / PRINCIPLES', title: 'Three things we do not trade away.', hint: 'Each monolith holds one. Select it to read the commitment.', accent: 'orange' },
  { id: 8, nav: 'CONTACT', kicker: '09 / CONTACT PORTAL', title: 'HAVE SOMETHING WORTH BUILDING?', hint: "Let's turn your next idea into something real.", accent: 'orange' },
  { id: 9, nav: 'SKY', kicker: '10 / OPEN SKY', title: 'ONE UNIVERSE. ONE EXPERIENCE. INFINITE POSSIBILITIES.', hint: 'You crossed the portal. What gets built out here is up to you.', accent: 'orange' },
];

export const ENV_COUNT = ENVIRONMENTS.length;
export const LAST_ENV = ENV_COUNT - 1;
/** Stations with their own panel (not just a caption). */
export const CONTACT_ENV = 8;
export const SKY_ENV = 9;
