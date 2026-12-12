const mq = (q: string) => typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia(q).matches;

export const prefersReducedMotion = () => mq('(prefers-reduced-motion: reduce)');
export const isCoarsePointer = () => mq('(pointer: coarse)');

/** Lite mode: fewer cubes, particles and nodes, no antialiasing. */
export const isLite = () => (typeof window !== 'undefined' && window.innerWidth < 768) || isCoarsePointer();

export function hasWebGL(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}
