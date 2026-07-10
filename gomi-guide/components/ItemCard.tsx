import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

type Item = {
  item_id: string;
  name: Record<string, string>;
  category: Record<string, string>;
};

type Props = {
  item: Item;
  region: string;
  locale: string;
};

export default function ItemCard({ item, region, locale }: Props) {
  const t = useTranslations('item');

  return (
    <Link
      href={`/${region}/${item.item_id}`}
      className="block bg-white rounded-xl border border-gray-200 p-4 hover:border-green-400 hover:shadow-sm transition-all"
    >
      <p className="font-semibold text-gray-800">{item.name[locale]}</p>
      <p className="text-sm text-gray-500 mt-1">
        {t('category')}: {item.category[locale]}
      </p>
    </Link>
  );
}
