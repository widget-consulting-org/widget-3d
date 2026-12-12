/** Index of a station along the flight path: 0 = entrance … 8 = contact portal, 9 = open sky. */
export type EnvId = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export interface Field {
  k: string;
  v: string;
}

/** One selectable object in the universe, with the text shown in its detail panel. */
export interface ContentItem {
  id: string;
  env: EnvId;
  num: string;
  kicker: string;
  title: string;
  body: string;
  fields: Field[];
  /** Placeholder content that must be replaced before launch. */
  sample?: boolean;
}

export type Accent = 'orange' | 'cyan';

export interface EnvMeta {
  id: EnvId;
  nav: string;
  kicker: string;
  title: string;
  hint: string;
  accent: Accent;
}
