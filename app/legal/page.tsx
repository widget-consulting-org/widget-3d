import type { Metadata } from 'next';
import { LEGAL_NOTICE, SITE } from '@/content';
import { LegalView } from '@/ui/home/LegalView';

export const metadata: Metadata = {
  title: `${LEGAL_NOTICE.title} — ${SITE.name}`,
  alternates: { canonical: LEGAL_NOTICE.path },
};

export default function Page() {
  return <LegalView page={LEGAL_NOTICE} />;
}
