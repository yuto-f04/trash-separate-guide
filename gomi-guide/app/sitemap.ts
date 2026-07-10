import type { MetadataRoute } from 'next';
import { BASE_URL, LOCALES } from '@/lib/seo';
import { regionDataMap } from '@/lib/regions';

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  const now = new Date();

  for (const locale of LOCALES) {
    entries.push({
      url: `${BASE_URL}/${locale}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 1.0,
    });
  }

  for (const [region] of Object.entries(regionDataMap)) {
    for (const locale of LOCALES) {
      entries.push({
        url: `${BASE_URL}/${locale}/${region}`,
        lastModified: now,
        changeFrequency: 'weekly',
        priority: 0.8,
      });
    }
  }

  for (const [region, data] of Object.entries(regionDataMap)) {
    for (const item of data.items) {
      for (const locale of LOCALES) {
        entries.push({
          url: `${BASE_URL}/${locale}/${region}/${item.item_id}`,
          lastModified: now,
          changeFrequency: 'monthly',
          priority: 0.6,
        });
      }
    }
  }

  return entries;
}
