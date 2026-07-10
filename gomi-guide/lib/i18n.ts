import { routing } from '@/i18n/routing';

export type Locale = (typeof routing.locales)[number];

export function isValidLocale(locale: string): locale is Locale {
  return (routing.locales as readonly string[]).includes(locale);
}

export function getLocalizedValue(
  obj: Record<string, string>,
  locale: string,
  fallback = 'ja',
): string {
  return obj[locale] ?? obj[fallback] ?? Object.values(obj)[0] ?? '';
}
