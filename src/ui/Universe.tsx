'use client';

import dynamic from 'next/dynamic';
import { useEffect } from 'react';
import { useNavigation } from '@/input/useNavigation';
import { hasWebGL } from '@/lib/device';
import { useUniverse } from '@/store/useUniverse';
import { ContactPanel } from './ContactPanel';
import { DetailPanel } from './DetailPanel';
import { EnvCaption } from './EnvCaption';
import { Header } from './Header';
import { Hero } from './Hero';
import { GuideBubble } from './GuideBubble';
import { HoverLabel } from './HoverLabel';
import { HUD } from './HUD';
import { NoWebGL } from './NoWebGL';
import { SkyPanel } from './SkyPanel';

// three.js is client-only and heavy: split it out and load it after the HTML layer.
const Experience = dynamic(() => import('@/scene/Experience'), { ssr: false });

export function Universe() {
  const nav = useNavigation();
  const noGL = useUniverse((s) => s.noGL);
  const canRender = useUniverse((s) => s.glChecked && !s.noGL);

  // Runs on the client only, so the server render and the first client render match.
  useEffect(() => {
    useUniverse.setState({ glChecked: true, noGL: !hasWebGL() });
  }, []);

  return (
    <main
      className="wc"
      tabIndex={0}
      aria-label="Widget Consulting digital universe. Arrow keys travel between environments, Tab reaches objects, Enter selects, Escape returns."
      {...nav}
    >
      {canRender && <Experience />}
      <div className="u-vignette" aria-hidden="true" />
      {noGL && <NoWebGL />}
      <Header />
      <Hero />
      <EnvCaption />
      <DetailPanel />
      <ContactPanel />
      <SkyPanel />
      <GuideBubble />
      <HoverLabel />
      <HUD />
    </main>
  );
}
