import type { Metadata } from 'next';
import { PRIVACY, SITE } from '@/content';
import { LegalView } from '@/ui/home/LegalView';

export const metadata: Metadata = {
  title: `${PRIVACY.title} — ${SITE.name}`,
  alternates: { canonical: PRIVACY.path },
};

export default function Page() {
  return <LegalView page={PRIVACY} />;
}
