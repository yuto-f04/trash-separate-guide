export const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL ?? 'https://gomi-guide.vercel.app';

export const LOCALES = ['ja', 'en', 'zh', 'ko'] as const;
export type SupportedLocale = (typeof LOCALES)[number];

export const OG_LOCALE: Record<SupportedLocale, string> = {
  ja: 'ja_JP',
  en: 'en_US',
  zh: 'zh_CN',
  ko: 'ko_KR',
};

export const TOP_TITLES: Record<SupportedLocale, string> = {
  ja: '地域を選択',
  en: 'Select Your Area',
  zh: '选择地区',
  ko: '지역 선택',
};

export const TOP_DESCRIPTIONS: Record<SupportedLocale, string> = {
  ja: '渋谷区など東京のゴミ分別ルールを日本語・英語・中国語・韓国語で確認できます。',
  en: 'Check garbage sorting rules for Shibuya and other Tokyo areas in English, Japanese, Chinese, and Korean.',
  zh: '可以用中文、日语、英语、韩语确认涩谷区等东京地区的垃圾分类规则。',
  ko: '시부야구 등 도쿄 지역의 쓰레기 분리수거 규칙을 한국어, 일본어, 영어, 중국어로 확인할 수 있습니다.',
};

/** hreflang alternates for a given path suffix (e.g. "" or "/shibuya" or "/shibuya/pet_bottle") */
export function getHreflangAlternates(pathSuffix: string): Record<string, string> {
  const languages: Record<string, string> = { 'x-default': `/ja${pathSuffix}` };
  for (const locale of LOCALES) {
    languages[locale] = `/${locale}${pathSuffix}`;
  }
  return languages;
}
