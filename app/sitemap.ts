import type { MetadataRoute } from 'next';
import { LEGAL_NOTICE, PRIVACY, SITE } from '@/content';

export default function sitemap(): MetadataRoute.Sitemap {
  const at = new Date();
  return [
    { url: `${SITE.url}/`, lastModified: at, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE.url}/explore`, lastModified: at, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE.url}${LEGAL_NOTICE.path}`, lastModified: at, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${SITE.url}${PRIVACY.path}`, lastModified: at, changeFrequency: 'yearly', priority: 0.2 },
  ];
}
