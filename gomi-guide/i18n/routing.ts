import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['ja', 'en', 'zh', 'ko'],
  defaultLocale: 'ja',
});

export type Locale = (typeof routing.locales)[number];
