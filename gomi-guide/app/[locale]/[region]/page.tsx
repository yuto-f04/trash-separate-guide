import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import RegionPageClient from '@/components/RegionPageClient';
import { regionDataMap } from '@/lib/regions';
import { OG_LOCALE, getHreflangAlternates, type SupportedLocale } from '@/lib/seo';
import { getLocalizedValue } from '@/lib/i18n';

export function generateStaticParams() {
  return Object.keys(regionDataMap).map((region) => ({ region }));
}

const REGION_DESC_SUFFIXES: Record<SupportedLocale, string> = {
  ja: 'のゴミ分別ガイド。品目ごとの分別区分・収集日を確認できます。',
  en: ' garbage sorting guide. Check waste categories and collection days for each item.',
  zh: '垃圾分类指南。可以确认各品目的分类和收集日。',
  ko: ' 쓰레기 분리수거 가이드. 품목별 분류 구분 및 수거일을 확인할 수 있습니다.',
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; region: string }>;
}): Promise<Metadata> {
  const { locale, region } = await params;
  const l = locale as SupportedLocale;
  const data = regionDataMap[region];
  if (!data) return {};

  const regionName = getLocalizedValue(data.region_name, locale);
  const suffix = REGION_DESC_SUFFIXES[l] ?? REGION_DESC_SUFFIXES.ja;

  return {
    title: regionName,
    description: `${regionName}${suffix}`,
    openGraph: {
      locale: OG_LOCALE[l] ?? 'ja_JP',
      alternateLocale: Object.entries(OG_LOCALE)
        .filter(([k]) => k !== locale)
        .map(([, v]) => v),
    },
    alternates: { languages: getHreflangAlternates(`/${region}`) },
  };
}

export default async function RegionPage({
  params,
}: {
  params: Promise<{ locale: string; region: string }>;
}) {
  const { locale, region } = await params;
  setRequestLocale(locale);

  const data = regionDataMap[region];
  if (!data) notFound();

  return <RegionPageClient data={data} locale={locale} region={region} />;
}
