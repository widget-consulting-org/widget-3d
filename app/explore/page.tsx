import type { Metadata } from 'next';
import { SITE } from '@/content';
import { TextContent } from '@/ui/TextContent';
import { Universe } from '@/ui/Universe';

export const metadata: Metadata = {
  title: `${SITE.name} — 3D universe`,
  alternates: { canonical: '/explore' },
};

export default function Explore() {
  return (
    <>
      <Universe />
      <TextContent />
    </>
  );
}
