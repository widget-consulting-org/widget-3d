import type { ContentItem, EnvId, Field } from './types';

export const pad = (n: number) => String(n).padStart(2, '0');

/** Builds the items of one environment with consistent ids and numbering. */
export function defineItems<T>(
  env: EnvId,
  prefix: string,
  rows: T[],
  map: (row: T, i: number) => { kicker: string; title: string; body: string; fields: Field[]; sample?: boolean },
): ContentItem[] {
  return rows.map((row, i) => ({ id: `${prefix}${i}`, env, num: pad(i + 1), ...map(row, i) }));
}
