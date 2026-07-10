import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { BASE_URL } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Gomi Guide | 多言語ゴミ分別ガイド',
    template: '%s | Gomi Guide',
  },
  description:
    '在日外国人向け多言語ゴミ分別ガイド。渋谷区など東京23区のゴミ分別ルールを日本語・英語・中国語・韓国語で確認できます。',
  openGraph: {
    siteName: 'Gomi Guide',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html suppressHydrationWarning>
      <body className="min-h-screen flex flex-col antialiased">{children}</body>
    </html>
  );
}
