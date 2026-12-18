/** Site-wide settings. Public links come from env vars so they can differ per deployment. */
export const SITE = {
  name: 'Widget Consulting',
  tagline: 'Software Engineering / Artificial Intelligence / Digital Experiences.',
  description:
    'Widget Consulting engineers digital products, AI systems and digital experiences. Explore our universe.',
  /** Public origin, no trailing slash. Must be set in production: sitemap, robots and share previews use it. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, ''),
  /** Alt text of the share preview image (app/opengraph-image.tsx). */
  ogAlt: 'Widget Consulting — We engineer what comes next. Software engineering, artificial intelligence and digital experiences, from Sfax, Tunisia.',
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || '',
  linkedinUrl: process.env.NEXT_PUBLIC_LINKEDIN_URL || '',
};
