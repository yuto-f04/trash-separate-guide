import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function NotFound() {
  const t = useTranslations('not_found');

  return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center">
      <div className="text-6xl mb-6">🗑️</div>
      <h1 className="text-2xl font-bold text-gray-800 mb-3">{t('title')}</h1>
      <p className="text-gray-500 mb-8">{t('description')}</p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-green-600 text-white font-medium hover:bg-green-700 transition-colors"
      >
        ♻️ {t('backToTop')}
      </Link>
    </div>
  );
}
