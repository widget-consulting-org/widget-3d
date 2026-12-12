/** Site-wide settings. Public links come from env vars so they can differ per deployment. */
export const SITE = {
  name: 'Widget Consulting',
  tagline: 'Software Engineering / Artificial Intelligence / Digital Experiences.',
  description:
    'Widget Consulting engineers digital products, AI systems and digital experiences. Explore our universe.',
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || '',
  linkedinUrl: process.env.NEXT_PUBLIC_LINKEDIN_URL || '',
};
