import type { Metadata } from 'next';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import { getLocalizedValue } from '@/lib/i18n';
import type { GomiItem } from '@/lib/search';
import { regionDataMap } from '@/lib/regions';
import { OG_LOCALE, getHreflangAlternates, type SupportedLocale } from '@/lib/seo';

export function generateStaticParams() {
  return Object.entries(regionDataMap).flatMap(([region, data]) =>
    data.items.map((item) => ({ region, item_id: item.item_id })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; region: string; item_id: string }>;
}): Promise<Metadata> {
  const { locale, region, item_id } = await params;
  const l = locale as SupportedLocale;
  const data = regionDataMap[region];
  if (!data) return {};

  const item = data.items.find((i) => i.item_id === item_id);
  if (!item) return {};

  const itemName = getLocalizedValue(item.name, locale);
  const regionName = getLocalizedValue(data.region_name, locale);
  const category = getLocalizedValue(item.category, locale);

  const descTemplates: Record<SupportedLocale, string> = {
    ja: `${regionName}の${itemName}の分別方法（${category}）と収集日を確認できます。`,
    en: `Check how to sort ${itemName} (${category}) in ${regionName}, Japan.`,
    zh: `查看${regionName}${itemName}（${category}）的分类方法和收集日。`,
    ko: `${regionName}의 ${itemName}（${category}）분류 방법과 수거일을 확인할 수 있습니다.`,
  };

  return {
    title: `${itemName}｜${regionName}`,
    description: descTemplates[l] ?? descTemplates.ja,
    openGraph: {
      locale: OG_LOCALE[l] ?? 'ja_JP',
      alternateLocale: Object.entries(OG_LOCALE)
        .filter(([k]) => k !== locale)
        .map(([, v]) => v),
    },
    alternates: { languages: getHreflangAlternates(`/${region}/${item_id}`) },
  };
}

export default async function ItemDetailPage({
  params,
}: {
  params: Promise<{ locale: string; region: string; item_id: string }>;
}) {
  const { locale, region, item_id } = await params;
  setRequestLocale(locale);

  const data = regionDataMap[region];
  if (!data) notFound();

  const item = data.items.find((i) => i.item_id === item_id);
  if (!item) notFound();

  return (
    <ItemDetailContent
      item={item}
      region={region}
      locale={locale}
      regionName={data.region_name}
    />
  );
}

type ContentProps = {
  item: GomiItem;
  region: string;
  locale: string;
  regionName: Record<string, string>;
};

function ItemDetailContent({ item, region, locale, regionName }: ContentProps) {
  const t = useTranslations('item');

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <Link
        href={`/${region}`}
        className="inline-flex items-center gap-1 text-sm text-green-700 hover:text-green-900 mb-6"
      >
        ← {t('backToList')} ({getLocalizedValue(regionName, locale)})
      </Link>

      <h1 className="text-2xl font-bold text-gray-800 mb-2">
        {getLocalizedValue(item.name, locale)}
      </h1>

      <span className="inline-block bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full mb-6">
        {getLocalizedValue(item.category, locale)}
      </span>

      <dl className="space-y-4">
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <dt className="text-xs text-gray-500 mb-1">{t('notes')}</dt>
          <dd className="text-gray-800">{getLocalizedValue(item.notes, locale)}</dd>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <dt className="text-xs text-gray-500 mb-1">{t('collectionDay')}</dt>
          <dd className="text-gray-800 font-medium">{item.collection_day}</dd>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <dt className="text-xs text-gray-500 mb-1">{t('source')}</dt>
          <dd>
            <a
              href={item.source_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-700 hover:underline break-all text-sm"
            >
              {item.source_url}
            </a>
          </dd>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <dt className="text-xs text-gray-500 mb-1">{t('lastVerified')}</dt>
          <dd className="text-gray-600 text-sm">{item.last_verified_date}</dd>
        </div>
      </dl>
    </div>
  );
}
