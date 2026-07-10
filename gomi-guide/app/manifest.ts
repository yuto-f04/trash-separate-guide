import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Gomi Guide | 多言語ゴミ分別ガイド',
    short_name: 'Gomi Guide',
    description: '在日外国人向け多言語ゴミ分別ガイド',
    start_url: '/ja',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#15803d',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  };
}
