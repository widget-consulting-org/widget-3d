'use client';

import { useCallback } from 'react';
import type { KeyboardEvent, PointerEvent, WheelEvent } from 'react';
import { itemsOf, LAST_ENV } from '@/content';
import { sound } from '@/lib/audio';
import { clamp } from '@/lib/math';
import { registry } from '@/scene/registry';
import { rig } from '@/store/rig';
import { useUniverse } from '@/store/useUniverse';
import { back, go, select, startTour, stopTour } from './actions';

const isCanvas = (t: EventTarget | null) => t instanceof HTMLCanvasElement;
const inUI = (t: EventTarget | null) => t instanceof Element && !!t.closest('[data-ui]');

function setPtr(e: PointerEvent, root: HTMLElement) {
  const r = root.getBoundingClientRect();
  if (!r.width || !r.height) return;
  rig.ptr.x = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1);
  rig.ptr.y = clamp(-(((e.clientY - r.top) / r.height) * 2 - 1), -1, 1);
  rig.touch = e.pointerType === 'touch';
  rig.overUI = !isCanvas(e.target);
  rig.ptrDirty = true;
}

/**
 * One set of handlers on <main>: wheel / drag / touch travel, mouse look,
 * click-to-select and keyboard navigation. No competing window listeners.
 */
export function useNavigation() {
  const onWheel = useCallback((e: WheelEvent) => {
    if (!rig.ready || inUI(e.target) || useUniverse.getState().sel) return;
    stopTour(true);
    const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
    const now = performance.now();
    if (rig.reduce) {
      // Reduced motion: one discrete step per gesture.
      rig.wheelAcc += dy;
      if (Math.abs(rig.wheelAcc) > 60 && now > rig.wheelLock) {
        go(useUniverse.getState().env + (rig.wheelAcc > 0 ? 1 : -1));
        rig.wheelAcc = 0;
        rig.wheelLock = now + 500;
      }
      return;
    }
    rig.target = clamp(rig.target + dy * 0.0007, 0, LAST_ENV);
    rig.lastInput = now;
  }, []);

  const onPointerDown = useCallback((e: PointerEvent<HTMLElement>) => {
    sound.unlock();
    if (!isCanvas(e.target)) return;
    setPtr(e, e.currentTarget);
    rig.down = { x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, moved: 0, touch: e.pointerType === 'touch' };
    try {
      (e.target as HTMLCanvasElement).setPointerCapture(e.pointerId);
    } catch {
      /* capture is optional */
    }
  }, []);

  const onPointerMove = useCallback((e: PointerEvent<HTMLElement>) => {
    setPtr(e, e.currentTarget);
    const d = rig.down;
    if (!d) return;
    const dx = e.clientX - d.lx;
    const dy = e.clientY - d.ly;
    d.lx = e.clientX;
    d.ly = e.clientY;
    d.moved += Math.abs(dx) + Math.abs(dy);
    if (d.moved <= 6) return;
    const { env, sel } = useUniverse.getState();
    rig.yawT = clamp(rig.yawT + dx * 0.003, -0.6, 0.6);
    if (env === 2) rig.coreSpin += dx * 0.006;
    if (d.touch) {
      if (!sel && !rig.reduce) {
        stopTour(true);
        rig.target = clamp(rig.target - dy * 0.003, 0, LAST_ENV);
        rig.lastInput = performance.now();
      }
    } else rig.pitchT = clamp(rig.pitchT + dy * 0.002, -0.3, 0.3);
  }, []);

  const onPointerUp = useCallback((e: PointerEvent<HTMLElement>) => {
    const d = rig.down;
    rig.down = null;
    if (!d) return;
    rig.lastInput = performance.now();
    const { sel, env } = useUniverse.getState();
    if (d.moved <= 6) {
      if (!sel) {
        const id = registry.pick();
        if (id) select(id);
      }
    } else if (d.touch && rig.reduce && !sel) {
      const dy = e.clientY - d.y;
      if (Math.abs(dy) > 50) go(env + (dy < 0 ? 1 : -1));
    }
  }, []);

  const onKeyDown = useCallback((e: KeyboardEvent) => {
    sound.unlock();
    const tag = (e.target as HTMLElement).tagName;
    const typing = tag === 'INPUT' || tag === 'TEXTAREA';
    const { env, sel, kbId } = useUniverse.getState();
    const k = e.key;
    if (k === 'Escape') {
      if (sel) {
        back();
        e.preventDefault();
      }
      return;
    }
    if (typing) return;
    if (k === 'ArrowDown' || k === 'PageDown') {
      go(env + 1);
      e.preventDefault();
    } else if (k === 'ArrowUp' || k === 'PageUp') {
      go(env - 1);
      e.preventDefault();
    } else if (k === 'ArrowRight' || k === 'ArrowLeft') {
      const its = itemsOf(env);
      if (!its.length || sel) return;
      const n = its.length;
      const cur = its.findIndex((it) => it.id === kbId);
      const nk = k === 'ArrowRight' ? (cur + 1) % n : cur <= 0 ? n - 1 : cur - 1;
      useUniverse.setState({ kbId: its[nk].id });
      e.preventDefault();
    } else if (k === 'Enter' && tag !== 'BUTTON' && tag !== 'A') {
      if (env === 0) startTour();
      else if (kbId && !sel) select(kbId);
    }
  }, []);

  return { onWheel, onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp, onKeyDown };
}
