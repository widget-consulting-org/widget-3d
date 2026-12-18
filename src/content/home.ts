import type { Accent, EnvId } from './types';
import { ENVIRONMENTS } from './environments';
import { SITE } from './site';

/** One section of the classic home page. `env` takes its items from that station's content. */
export interface HomeSection {
  id: string;
  kicker: string;
  title: string;
  intro: string;
  accent: Accent;
  env?: EnvId;
}

/** Words of the classic home page (`/`). The 3D universe (`/explore`) uses environments.ts. */
export const HOME = {
  hero: {
    eyebrow: 'WIDGET CONSULTING · SFAX, TUNISIA',
    title: ENVIRONMENTS[0].title,
    lede: SITE.tagline,
    primary: 'START A PROJECT',
    secondary: 'EXPLORE IN 3D',
  },
  nav: [
    { href: '#about', label: 'ABOUT' },
    { href: '#services', label: 'SERVICES' },
    { href: '#work', label: 'WORK' },
    { href: '#product', label: 'PRODUCT' },
    { href: '#method', label: 'METHOD' },
  ],
  navContact: 'CONTACT',
  explore: 'EXPLORE IN 3D',
  projectKicker: (num: string) => `PROJECT ${num}`,
  /** Link from the 3D universe back to this page. */
  backToSite: 'BACK TO SITE',
  about: {
    paragraphs: [
      'Widget Consulting supports businesses through their digital transformation: from architecture consulting to the development, deployment and maintenance of their tools.',
      'Our two trades, product publisher and service provider, let us bring to every project methods proven on our own software.',
    ],
    facts: [
      { k: 'SECTORS', v: 'Construction, industry, weddings and events, retail and marketplaces, business services' },
      { k: 'BASED IN', v: 'Sfax, Tunisia · working worldwide' },
      { k: 'LANGUAGES', v: 'French, English' },
    ],
  },
  sections: {
    about: { id: 'about', kicker: '01 / ABOUT', title: 'A technology company that builds its own software.', intro: '', accent: 'orange' },
    services: { id: 'services', kicker: '02 / SERVICES', title: 'Six capabilities, one engineering practice.', intro: 'From the first prototype to a product we keep running.', accent: 'orange', env: 1 },
    ai: { id: 'ai', kicker: '03 / ARTIFICIAL INTELLIGENCE', title: 'Intelligence, wired into the product.', intro: 'AI where it removes real work, with a human in control.', accent: 'cyan', env: 2 },
    work: { id: 'work', kicker: '04 / WORK', title: 'Projects we built.', intro: 'Real projects, with their status stated as it is.', accent: 'orange', env: 3 },
    product: { id: 'product', kicker: '05 / PRODUCT', title: 'Edulink, built in-house.', intro: '', accent: 'cyan', env: 5 },
    method: { id: 'method', kicker: '06 / METHOD', title: 'Five stages from idea to release.', intro: '', accent: 'orange', env: 4 },
    stack: { id: 'stack', kicker: '07 / STACK', title: 'The tools we build with.', intro: '', accent: 'cyan', env: 6 },
    principles: { id: 'principles', kicker: '08 / PRINCIPLES', title: 'Three things we do not trade away.', intro: '', accent: 'orange', env: 7 },
    contact: { id: 'contact', kicker: '09 / CONTACT', title: ENVIRONMENTS[8].title, intro: ENVIRONMENTS[8].hint, accent: 'orange' },
  } satisfies Record<string, HomeSection>,
  footer: {
    rights: `© ${new Date().getFullYear()} ${SITE.name}. All rights reserved.`,
  },
};
