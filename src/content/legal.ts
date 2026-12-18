import { SITE } from './site';

/** One block of a legal page: a heading, then paragraphs and/or label–value rows. */
export interface LegalBlock {
  h: string;
  p?: string[];
  rows?: { k: string; v: string }[];
}

export interface LegalPage {
  path: string;
  title: string;
  kicker: string;
  updated: string;
  intro: string;
  blocks: LegalBlock[];
}

const email = SITE.contactEmail || '[CONTACT EMAIL]';

/**
 * Legal notice and privacy policy. Facts we do not have yet stay as [BRACKETED PLACEHOLDERS]:
 * fill them from the company's registration papers and the hosting contract, then have a lawyer read both pages.
 * The privacy policy describes what the code does: update it whenever data handling changes
 * (analytics, cookies, a database, another mail provider…).
 */
export const LEGAL_NOTICE: LegalPage = {
  path: '/legal',
  kicker: 'LEGAL',
  title: 'Legal notice',
  updated: '18 December 2026',
  intro: `This website is published by ${SITE.name}.`,
  blocks: [
    {
      h: 'Publisher',
      rows: [
        { k: 'COMPANY', v: SITE.name },
        { k: 'LEGAL FORM', v: '[LEGAL FORM, E.G. SUARL OR SARL] — share capital [AMOUNT] TND' },
        { k: 'REGISTERED OFFICE', v: '[STREET ADDRESS], Sfax, Tunisia' },
        { k: 'NATIONAL BUSINESS REGISTER (RNE)', v: '[RNE IDENTIFIER]' },
        { k: 'TAX ID (MATRICULE FISCAL)', v: '[MATRICULE FISCAL]' },
        { k: 'PUBLICATION DIRECTOR', v: '[FULL NAME], [ROLE]' },
        { k: 'EMAIL', v: email },
        { k: 'PHONE', v: '+216 52 249 049' },
      ],
    },
    {
      h: 'Hosting',
      rows: [
        { k: 'HOST', v: '[HOSTING PROVIDER NAME]' },
        { k: 'ADDRESS', v: '[HOSTING PROVIDER ADDRESS]' },
        { k: 'WEBSITE', v: '[HOSTING PROVIDER WEBSITE]' },
      ],
    },
    {
      h: 'Intellectual property',
      p: [
        `The texts, visuals, 3D scenes, code and brand elements of this website belong to ${SITE.name}, unless stated otherwise. Reproducing them without written permission is not allowed.`,
        'Project, product and company names mentioned in the case studies belong to their respective owners.',
        'Typefaces: Space Grotesk and JetBrains Mono, under the SIL Open Font License. 3D rendering: three.js, under the MIT License.',
      ],
    },
    {
      h: 'Liability',
      p: [
        `${SITE.name} keeps the information on this website as accurate as it can, but it may contain errors or become out of date. It does not form a contractual offer.`,
        'Links to other websites are provided for convenience; we are not responsible for their content.',
      ],
    },
    {
      h: 'Personal data',
      p: ['How the contact form handles your data is explained in the privacy policy.'],
    },
  ],
};

export const PRIVACY: LegalPage = {
  path: '/privacy',
  kicker: 'PRIVACY',
  title: 'Privacy policy',
  updated: '18 December 2026',
  intro: `This page explains what personal data this website handles, why, and what you can ask of ${SITE.name}. In short: no cookies, no tracking, and the contact form is only used to answer you.`,
  blocks: [
    {
      h: 'Who is responsible',
      p: [`${SITE.name}, [STREET ADDRESS], Sfax, Tunisia, is the data controller. Contact: ${email}.`],
    },
    {
      h: 'The contact form',
      rows: [
        { k: 'WHAT WE COLLECT', v: 'Your name, your email address and the description of your project.' },
        { k: 'WHY', v: 'To read your request and reply to it. Nothing else: no newsletter, no resale, no profiling.' },
        { k: 'LEGAL BASIS', v: 'Your request: you send the form to start a conversation with us (steps taken at your request before a possible contract).' },
        { k: 'HOW IT TRAVELS', v: 'The website does not store the message. It is sent as an email through Resend (resend.com, United States) to our mailbox.' },
        { k: 'HOW LONG WE KEEP IT', v: 'The email stays in our mailbox for [RETENTION PERIOD, E.G. 3 YEARS AFTER OUR LAST EXCHANGE], then it is deleted.' },
        { k: 'WHO SEES IT', v: `The ${SITE.name} team, and our email providers (Resend and [MAILBOX PROVIDER]) only to deliver and store it.` },
      ],
    },
    {
      h: 'Technical data',
      p: [
        'To block spam, the server keeps your IP address in memory for at most 10 minutes, to count how many messages it sent. It is never written to disk by the website.',
        'Like any web server, our host keeps access logs (IP address, date, page requested, browser) for security: [HOST LOG RETENTION PERIOD].',
      ],
    },
    {
      h: 'Cookies and tracking',
      p: [
        'This website sets no cookies, uses no analytics or advertising tools, and stores nothing in your browser. Fonts are served from our own server, not from Google.',
        'The 3D universe can speak through your browser’s built-in voice. Some browsers use an online voice service from their maker for this; only the guide’s own lines are sent, never your data.',
      ],
    },
    {
      h: 'Transfers outside Tunisia',
      p: [
        'Resend processes emails in the United States. [HOSTING PROVIDER] hosts the website in [HOSTING COUNTRY]. These providers only process the data to deliver the service.',
      ],
    },
    {
      h: 'Your rights',
      p: [
        `You can ask to access, correct or delete your data, or object to its use, by writing to ${email}. We answer within one month.`,
        'In Tunisia, personal data is protected by Organic Law No. 2004-63 of 27 July 2004; you can complain to the national authority, the INPDP (www.inpdp.tn). If you live in the European Union, the GDPR also gives you these rights and you can complain to your own data protection authority.',
      ],
    },
    {
      h: 'Changes',
      p: ['If the way we handle data changes, this page changes too, with a new date at the top.'],
    },
  ],
};

export const LEGAL_LINKS = [
  { href: LEGAL_NOTICE.path, label: 'LEGAL NOTICE' },
  { href: PRIVACY.path, label: 'PRIVACY' },
];
