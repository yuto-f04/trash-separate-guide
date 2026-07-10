'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/navigation';

type SearchResult = {
  item_id: string;
  name: Record<string, string>;
};

type Props = {
  region: string;
  locale: string;
  items: SearchResult[];
};

export default function SearchBox({ region, locale, items }: Props) {
  const t = useTranslations('search');
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const q = e.target.value;
    setQuery(q);
    if (!q.trim()) {
      setResults([]);
      return;
    }
    const filtered = items.filter((item) =>
      item.name[locale]?.toLowerCase().includes(q.toLowerCase()),
    );
    setResults(filtered.slice(0, 8));
  }

  function handleSelect(itemId: string) {
    setQuery('');
    setResults([]);
    router.push(`/${region}/${itemId}`);
  }

  return (
    <div className="relative w-full max-w-xl mx-auto">
      <input
        type="search"
        value={query}
        onChange={handleChange}
        placeholder={t('placeholder')}
        className="w-full px-5 py-3 rounded-full border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 text-base"
      />
      {results.length > 0 && (
        <ul className="absolute left-0 right-0 top-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-50 overflow-hidden">
          {results.map((item) => (
            <li key={item.item_id}>
              <button
                type="button"
                onClick={() => handleSelect(item.item_id)}
                className="w-full text-left px-5 py-3 hover:bg-green-50 transition-colors text-gray-700"
              >
                {item.name[locale]}
              </button>
            </li>
          ))}
        </ul>
      )}
      {query && results.length === 0 && (
        <p className="absolute left-0 right-0 top-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-50 px-5 py-3 text-gray-400 text-sm">
          {t('noResults')}
        </p>
      )}
    </div>
  );
}
