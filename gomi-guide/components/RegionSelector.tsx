import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

type Region = {
  id: string;
  name: Record<string, string>;
  available: boolean;
};

type Props = {
  regions: Region[];
  locale: string;
};

export default function RegionSelector({ regions, locale }: Props) {
  const t = useTranslations('top');

  return (
    <ul className="space-y-2">
      {regions.map((region) =>
        region.available ? (
          <li key={region.id}>
            <Link
              href={`/${region.id}`}
              className="flex items-center justify-between px-4 py-3 rounded-xl bg-green-50 hover:bg-green-100 text-green-800 font-medium transition-colors"
            >
              <span>{region.name[locale]}</span>
              <span className="text-green-500">→</span>
            </Link>
          </li>
        ) : (
          <li key={region.id}>
            <span className="flex items-center justify-between px-4 py-3 rounded-xl bg-gray-50 text-gray-400 cursor-not-allowed">
              <span>{region.name[locale]}</span>
              <span className="text-xs border border-gray-300 rounded-full px-2 py-0.5">
                {t('comingSoon')}
              </span>
            </span>
          </li>
        ),
      )}
    </ul>
  );
}
