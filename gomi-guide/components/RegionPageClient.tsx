'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { getLocalizedValue } from '@/lib/i18n';
import type { RegionData } from '@/lib/search';
import SearchBox from '@/components/SearchBox';
import ItemCard from '@/components/ItemCard';

type Props = {
  data: RegionData;
  locale: string;
  region: string;
};

export default function RegionPageClient({ data, locale, region }: Props) {
  const t = useTranslations('region');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const uniqueCategories = Array.from(
    new Set(data.items.map((item) => getLocalizedValue(item.category, locale))),
  );

  const filteredItems =
    selectedCategory === null
      ? data.items
      : data.items.filter(
          (item) => getLocalizedValue(item.category, locale) === selectedCategory,
        );

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        {getLocalizedValue(data.region_name, locale)}
      </h1>

      <div className="mb-6">
        <p className="text-sm text-gray-500 mb-2">{t('searchTitle')}</p>
        <SearchBox region={region} locale={locale} items={data.items} />
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        <button
          type="button"
          onClick={() => setSelectedCategory(null)}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
            selectedCategory === null
              ? 'bg-green-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          {t('categoryAll')}
        </button>
        {uniqueCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              selectedCategory === cat
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {filteredItems.map((item) => (
          <ItemCard key={item.item_id} item={item} region={region} locale={locale} />
        ))}
      </div>
    </div>
  );
}
