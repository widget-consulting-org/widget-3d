'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { hasWebGL } from '@/lib/device';
import { clamp } from '@/lib/math';
import { rig } from '@/store/rig';
import { useUniverse } from '@/store/useUniverse';

const Experience = dynamic(() => import('@/scene/Experience'), { ssr: false });

/**
 * The 3D entrance behind the home page hero. It only follows the pointer (parallax):
 * wheel and touch keep scrolling the page. Rendering stops once the hero is scrolled away.
 */
export function HeroScene() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const canRender = useUniverse((s) => s.glChecked && !s.noGL);

  useEffect(() => {
    useUniverse.setState({ glChecked: true, noGL: !hasWebGL() });
  }, []);

  useEffect(() => {
    const el = ref.current?.parentElement;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      rig.ptr.x = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1);
      rig.ptr.y = clamp(-(((e.clientY - r.top) / r.height) * 2 - 1), -1, 1);
    };
    el.addEventListener('pointermove', move);
    return () => {
      io.disconnect();
      el.removeEventListener('pointermove', move);
    };
  }, []);

  return (
    <div ref={ref} className="h-hero-scene" aria-hidden="true">
      {canRender && <Experience hero paused={!visible} />}
    </div>
  );
}
