import Fuse from 'fuse.js';

export type GomiItem = {
  item_id: string;
  name: Record<string, string>;
  category: Record<string, string>;
  notes: Record<string, string>;
  collection_day: string;
  source_url: string;
  last_verified_date: string;
};

export type RegionData = {
  region_id: string;
  region_name: Record<string, string>;
  items: GomiItem[];
};

export function createSearchIndex(items: GomiItem[], locale: string) {
  return new Fuse(items, {
    keys: [
      { name: `name.${locale}`, weight: 3 },
      { name: `category.${locale}`, weight: 2 },
      { name: `notes.${locale}`, weight: 1 },
    ],
    threshold: 0.35,
    includeScore: true,
  });
}

export function searchItems(
  fuse: Fuse<GomiItem>,
  query: string,
): GomiItem[] {
  if (!query.trim()) return [];
  return fuse.search(query).map((r) => r.item);
}
