import { describe, expect, it } from 'vitest';
import { ALL_ITEMS, CONTENT, ENVIRONMENTS, findItem, itemsOf } from '@/content';

describe('content', () => {
  it('has unique ids', () => {
    const ids = ALL_ITEMS.map((i) => i.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('puts every item in the environment it is listed under', () => {
    for (const [env, items] of Object.entries(CONTENT)) for (const it of items ?? []) expect(it.env).toBe(Number(env));
  });

  it('has one environment meta per station, in order', () => {
    ENVIRONMENTS.forEach((m, i) => expect(m.id).toBe(i));
    expect(ENVIRONMENTS).toHaveLength(10);
  });

  it('finds items by id', () => {
    expect(findItem('e0')?.title).toBe('Digital Product Engineering');
    expect(findItem('nope')).toBeNull();
    expect(itemsOf(0)).toEqual([]);
  });

  it('has three real case studies, none flagged as sample', () => {
    expect(itemsOf(3)).toHaveLength(3);
    expect(itemsOf(3).some((i) => i.sample)).toBe(false);
  });
});
