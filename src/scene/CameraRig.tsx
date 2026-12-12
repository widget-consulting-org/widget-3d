'use client';

import { useFrame, useThree } from '@react-three/fiber';
import { useEffect } from 'react';
import * as THREE from 'three';
import { findItem, GUIDE, LAST_ENV, SKY_ENV } from '@/content';
import { say } from '@/guide/speech';
import { BOT_ID, tourStep } from '@/input/actions';
import { sound } from '@/lib/audio';
import { clamp, smooth } from '@/lib/math';
import { rig } from '@/store/rig';
import { markBuilt, useUniverse } from '@/store/useUniverse';
import { registry } from './registry';
import { CAM_POS, SKY, TIME } from './uniforms';
import { arcOffset, FOG_COLORS } from './utils/stations';
import { useLayout } from './utils/useLayout';

/** Per-frame scratch values. Module-level: there is exactly one CameraRig. */
const v = {
  pos: new THREE.Vector3(),
  look: new THREE.Vector3(),
  fp: new THREE.Vector3(),
  fl: new THREE.Vector3(),
  fpT: new THREE.Vector3(),
  flT: new THREE.Vector3(),
  yaw: 0,
  pitch: 0,
  hudT: 0,
  ray: new THREE.Raycaster(),
  ndc: new THREE.Vector2(),
};
const fogCols = FOG_COLORS.map((c) => new THREE.Color(c));

/**
 * Drives the camera along the stations, frames the selected object, applies pointer
 * parallax and drag-look, raycasts hover, and publishes the HUD readout.
 */
export function CameraRig() {
  const get = useThree((s) => s.get);
  const { portrait, sheet, stations } = useLayout();

  useEffect(() => {
    const cam = get().camera as THREE.PerspectiveCamera;
    cam.fov = portrait ? 72 : 58;
    cam.updateProjectionMatrix();
  }, [get, portrait]);

  useEffect(() => {
    useUniverse.setState({ sheet });
  }, [sheet]);

  useEffect(() => {
    registry.setPicker(() => {
      v.ray.setFromCamera(v.ndc.set(rig.ptr.x, rig.ptr.y), get().camera);
      if (registry.botHit && v.ray.intersectObject(registry.botHit, false).length) return BOT_ID;
      const hits = registry.hitsOf(useUniverse.getState().env);
      if (!hits.length) return null;
      const x = v.ray.intersectObjects(hits, false);
      return x.length ? (x[0].object.userData.id as string) : null;
    });
    return () => registry.setPicker(() => null);
  }, [get]);

  useFrame((state, delta) => {
    const cam = state.camera;
    const scene = state.scene;
    const dt = Math.min(0.05, delta);
    const now = performance.now();
    if (!rig.reduce) rig.clock += dt;
    TIME.value = rig.clock;
    const st = useUniverse.getState();

    // travel: follow the target, settle on the nearest environment when input rests
    if (!rig.down && now - rig.lastInput > 700) rig.target += (Math.round(rig.target) - rig.target) * Math.min(1, dt * 2);
    rig.p += (rig.target - rig.p) * (rig.reduce ? 1 : Math.min(1, dt * 1.15));
    const P = clamp(rig.p, 0, LAST_ENV);
    const e = Math.round(P);
    if (e !== st.env) {
      sound.sfx('env', e);
      rig.envSay = now + 500;
      useUniverse.setState({ env: e, kbId: null, hover: null });
    }
    for (let i = 1; i <= LAST_ENV; i++) if (P > i - 1.15) markBuilt(i);
    rig.sky = smooth(clamp(P - (SKY_ENV - 1), 0, 1));
    SKY.value = rig.sky;

    // position along the path
    const i0 = Math.min(LAST_ENV - 1, Math.floor(P));
    const s = smooth(P - i0);
    const A = stations[i0];
    const B = stations[i0 + 1];
    const pos = v.pos.set(A.p[0] + (B.p[0] - A.p[0]) * s, A.p[1] + (B.p[1] - A.p[1]) * s, A.p[2] + (B.p[2] - A.p[2]) * s);
    const look = v.look.set(A.l[0] + (B.l[0] - A.l[0]) * s, A.l[1] + (B.l[1] - A.l[1]) * s, A.l[2] + (B.l[2] - A.l[2]) * s);
    arcOffset(i0, s, pos, look);
    if (scene.fog) {
      scene.fog.color.copy(fogCols[i0]).lerp(fogCols[i0 + 1], s);
      if (scene.background instanceof THREE.Color) scene.background.copy(scene.fog.color);
    }

    // frame the selected object (panel at the right on desktop, at the bottom on small screens)
    const selected = registry.get(st.sel);
    if (selected) {
      const b = selected.base;
      const r = Math.max(3.6, selected.r * selected.k);
      if (sheet) {
        v.fpT.set(b.x, b.y - r * 0.4, b.z + r * 5.2);
        v.flT.set(b.x, b.y - r * 1.3, b.z);
      } else {
        v.fpT.set(b.x + r * 0.6, b.y + r * 0.2, b.z + r * 3.6);
        v.flT.set(b.x + r * 1.15, b.y, b.z);
      }
      // glide from one object to the next instead of cutting
      if (rig.f < 0.02 || rig.reduce) {
        v.fp.copy(v.fpT);
        v.fl.copy(v.flT);
      } else {
        const g = Math.min(1, dt * 1.7);
        v.fp.lerp(v.fpT, g);
        v.fl.lerp(v.flT, g);
      }
    }
    const focusOn = selected ? 1 : 0;
    rig.f += (focusOn - rig.f) * (rig.reduce ? 1 : Math.min(1, dt * 1.5));
    const fe = smooth(rig.f);
    pos.lerp(v.fp, fe);
    look.lerp(v.fl, fe);

    // pointer parallax + drag look
    const k = Math.min(1, dt * 5);
    const par = rig.reduce ? 0 : 1 - fe * 0.7;
    rig.sm.x += (rig.ptr.x - rig.sm.x) * k;
    rig.sm.y += (rig.ptr.y - rig.sm.y) * k;
    if (!rig.down) {
      rig.yawT *= Math.pow(0.08, dt);
      rig.pitchT *= Math.pow(0.08, dt);
    }
    v.yaw += (rig.yawT - v.yaw) * k;
    v.pitch += (rig.pitchT - v.pitch) * k;
    pos.x += rig.sm.x * 1.6 * par;
    pos.y += rig.sm.y * 1.0 * par;
    cam.position.copy(pos);
    cam.lookAt(look);
    cam.rotateY(-rig.sm.x * 0.04 * par + v.yaw);
    cam.rotateX(rig.sm.y * 0.03 * par + v.pitch);
    cam.updateMatrixWorld();
    CAM_POS.value.copy(pos);

    // hover raycast, only when the pointer moved
    if (rig.ptrDirty) {
      rig.ptrDirty = false;
      if (!st.sel && !rig.down && !rig.overUI && !rig.touch) {
        const id = registry.pick();
        if (id !== st.hover) {
          state.gl.domElement.style.cursor = id ? 'pointer' : 'grab';
          if (id) sound.sfx('hover');
          useUniverse.setState({ hover: id });
          if (id && id !== BOT_ID && now - rig.lastSay > 1500) {
            const it = findItem(id);
            if (it) say(GUIDE.hover(it.title), true);
          }
        }
      }
    }

    // W-01 announces the zone once travel has settled, then (on tour) steps through it
    if (rig.envSay && now > rig.envSay && Math.abs(rig.target - rig.p) < 0.3 && !st.sel) {
      rig.envSay = 0;
      const line = GUIDE.envLines[st.env];
      say(line);
      rig.tourIdx = -1;
      rig.tourWait = 0;
      rig.tourNeed = 2.2 + line.length * 0.065;
    }
    if (st.tour) {
      if (Math.abs(rig.target - rig.p) < 0.05 && !rig.envSay) {
        rig.tourWait += dt;
        if (rig.tourWait > rig.tourNeed) {
          rig.tourWait = 0;
          tourStep(now);
        }
      } else rig.tourWait = 0;
    }

    sound.wind(Math.abs(rig.target - rig.p) + Math.abs(focusOn - rig.f) * 0.5);

    // HUD readout, throttled
    v.hudT += dt;
    if (v.hudT > 0.15) {
      v.hudT = 0;
      const hud = { x: pos.x.toFixed(1), y: pos.y.toFixed(1), z: pos.z.toFixed(1), pct: Math.round((P / LAST_ENV) * 100) };
      const h = st.hud;
      if (hud.x !== h.x || hud.y !== h.y || hud.z !== h.z || hud.pct !== h.pct) useUniverse.setState({ hud });
    }
  });

  return null;
}
