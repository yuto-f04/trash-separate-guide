import type { Metadata } from 'next';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { getLocalizedValue } from '@/lib/i18n';
import { regionDataMap, tokyoRegionIds, osakaRegionIds, kanagawaRegionIds } from '@/lib/regions';
import {
  OG_LOCALE,
  TOP_TITLES,
  TOP_DESCRIPTIONS,
  getHreflangAlternates,
  type SupportedLocale,
} from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const l = locale as SupportedLocale;
  return {
    title: TOP_TITLES[l] ?? TOP_TITLES.ja,
    description: TOP_DESCRIPTIONS[l] ?? TOP_DESCRIPTIONS.ja,
    openGraph: {
      locale: OG_LOCALE[l] ?? 'ja_JP',
      alternateLocale: Object.entries(OG_LOCALE)
        .filter(([k]) => k !== locale)
        .map(([, v]) => v),
    },
    alternates: { languages: getHreflangAlternates('') },
  };
}

export default async function TopPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <TopPageContent locale={locale} />;
}

function RegionLink({ regionId, locale }: { regionId: string; locale: string }) {
  const data = regionDataMap[regionId];
  if (!data) return null;
  return (
    <li>
      <Link
        href={`/${regionId}`}
        className="flex items-center justify-between px-4 py-3 rounded-xl bg-green-50 hover:bg-green-100 text-green-800 font-medium transition-colors"
      >
        <span>{getLocalizedValue(data.region_name, locale)}</span>
        <span className="text-green-500 text-xs">
          {data.items.length}品目 →
        </span>
      </Link>
    </li>
  );
}

function TopPageContent({ locale }: { locale: string }) {
  const t = useTranslations('top');

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-800 mb-3">{t('heading')}</h1>
        <p className="text-gray-500">{t('subheading')}</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">🗼 {t('tokyo')}</h2>
          <ul className="space-y-2">
            {tokyoRegionIds.map((id) => (
              <RegionLink key={id} regionId={id} locale={locale} />
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">🏯 {t('osaka')}</h2>
          <ul className="space-y-2">
            {osakaRegionIds.map((id) => (
              <RegionLink key={id} regionId={id} locale={locale} />
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">⛵ {t('kanagawa')}</h2>
          <ul className="space-y-2">
            {kanagawaRegionIds.map((id) => (
              <RegionLink key={id} regionId={id} locale={locale} />
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
