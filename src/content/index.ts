import { ai } from './ai';
import { expertise } from './expertise';
import { method } from './method';
import { principles } from './principles';
import { product } from './product';
import { stack } from './stack';
import type { ContentItem, EnvId } from './types';
import { work } from './work';

export * from './types';
export { CONTACT_ENV, ENVIRONMENTS, ENV_COUNT, LAST_ENV, SKY_ENV } from './environments';
export { SITE } from './site';
export { GUIDE } from './guide';
export { HOME, type HomeSection } from './home';
export { CONTACT_FORM } from './contact';
export { LEGAL_LINKS, LEGAL_NOTICE, PRIVACY, type LegalBlock, type LegalPage } from './legal';

export const CONTENT: Partial<Record<EnvId, ContentItem[]>> = {
  1: expertise,
  2: ai,
  3: work,
  4: method,
  5: product,
  6: stack,
  7: principles,
};

export const ALL_ITEMS: ContentItem[] = Object.values(CONTENT).flat();
const BY_ID = new Map(ALL_ITEMS.map((it) => [it.id, it]));

export const itemsOf = (env: number): ContentItem[] => CONTENT[env as EnvId] ?? [];
export const findItem = (id: string | null | undefined): ContentItem | null => (id ? BY_ID.get(id) ?? null : null);
