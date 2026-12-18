import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { HOME, SITE } from '@/content';

export const alt = SITE.ogAlt;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const font = (pkg: string, file: string) => readFile(join(process.cwd(), 'node_modules/@fontsource', pkg, 'files', file));

const C = { bg: '#080C13', text: '#E8EBEF', muted: '#929BA9', clay: '#E65F36', orange: '#FF9A40', cyan: '#43D9E8' };

/** Isometric cube as three faces, like the cube field of the 3D scene. A plain function: the renderer only accepts SVG tags inside <svg>. */
function cube({ x, y, s, side = C.clay }: { x: number; y: number; s: number; side?: string }) {
  const w = s * 0.866;
  const pts = (p: number[][]) => p.map(([a, b]) => `${a},${b}`).join(' ');
  return [
    <polygon key={`${x}t`} points={pts([[x, y - s], [x + w, y - s / 2], [x, y], [x - w, y - s / 2]])} fill="#A3ABB9" />,
    <polygon key={`${x}l`} points={pts([[x - w, y - s / 2], [x, y], [x, y + s], [x - w, y + s / 2]])} fill="#5B6577" />,
    <polygon key={`${x}r`} points={pts([[x, y], [x + w, y - s / 2], [x + w, y + s / 2], [x, y + s]])} fill={side} />,
  ];
}

const CUBES = [
  { x: 1010, y: 150, s: 92 },
  { x: 860, y: 250, s: 58, side: C.cyan },
  { x: 1120, y: 330, s: 64 },
  { x: 930, y: 420, s: 110 },
  { x: 780, y: 120, s: 34 },
  { x: 1150, y: 520, s: 40, side: C.cyan },
  { x: 760, y: 470, s: 30 },
  { x: 1090, y: 60, s: 26 },
  { x: 700, y: 300, s: 22, side: C.cyan },
];

/** Share preview (LinkedIn, WhatsApp, X…) for every page, generated at build time. */
export default async function OpengraphImage() {
  const [bold, mono] = await Promise.all([
    font('space-grotesk', 'space-grotesk-latin-700-normal.woff'),
    font('jetbrains-mono', 'jetbrains-mono-latin-500-normal.woff'),
  ]);
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: C.bg, fontFamily: 'Space Grotesk' }}>
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: 'absolute', left: 0, top: 0 }}>
          <defs>
            <radialGradient id="glow" cx="0.78" cy="0.45" r="0.5">
              <stop offset="0" stopColor="#1A2E4A" />
              <stop offset="1" stopColor={C.bg} />
            </radialGradient>
          </defs>
          <rect width="1200" height="630" fill="url(#glow)" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <line key={`h${i}`} x1="0" x2="1200" y1={470 + i * i * 6} y2={470 + i * i * 6} stroke={C.clay} strokeOpacity={0.18} />
          ))}
          {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => (
            <line key={`v${i}`} x1={940} y1={380} x2={940 + i * 260} y2={630} stroke={C.clay} strokeOpacity={0.14} />
          ))}
          {CUBES.flatMap(cube)}
        </svg>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '72px 80px', width: 760, height: '100%' }}>
          <div style={{ display: 'flex', fontFamily: 'JetBrains Mono', fontSize: 24, letterSpacing: 5, color: C.text }}>
            WIDGET<span style={{ color: C.clay, margin: '0 14px' }}>/</span>
            <span style={{ color: C.muted }}>CONSULTING</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontSize: 92, fontWeight: 700, lineHeight: 0.95, letterSpacing: -3, color: C.text }}>{HOME.hero.title}</div>
            <div style={{ display: 'flex', marginTop: 28, fontSize: 26, color: C.muted }}>{SITE.tagline}</div>
          </div>
          <div style={{ display: 'flex', fontFamily: 'JetBrains Mono', fontSize: 20, letterSpacing: 5, color: C.orange }}>{HOME.hero.eyebrow}</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Space Grotesk', data: bold, weight: 700, style: 'normal' },
        { name: 'JetBrains Mono', data: mono, weight: 500, style: 'normal' },
      ],
    },
  );
}
