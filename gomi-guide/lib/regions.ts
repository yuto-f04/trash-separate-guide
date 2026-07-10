import type { RegionData } from '@/lib/search';
import shibuyaData from '@/data/tokyo_shibuya.json';
import shinjukuData from '@/data/tokyo_shinjuku.json';
import toshimaData from '@/data/tokyo_toshima.json';
import edogawaData from '@/data/tokyo_edogawa.json';
import shinagawaData from '@/data/tokyo_shinagawa.json';
import minatoData from '@/data/tokyo_minato.json';
import kotoData from '@/data/tokyo_koto.json';
import osakaData from '@/data/osaka_city.json';
import yokohamaData from '@/data/kanagawa_yokohama.json';

export const regionDataMap: Record<string, RegionData> = {
  shibuya: shibuyaData as RegionData,
  shinjuku: shinjukuData as RegionData,
  toshima: toshimaData as RegionData,
  edogawa: edogawaData as RegionData,
  shinagawa: shinagawaData as RegionData,
  minato: minatoData as RegionData,
  koto: kotoData as RegionData,
  osaka: osakaData as RegionData,
  yokohama: yokohamaData as RegionData,
};

export const tokyoRegionIds = ['shibuya', 'shinjuku', 'toshima', 'edogawa', 'shinagawa', 'minato', 'koto'] as const;
export const osakaRegionIds = ['osaka'] as const;
export const kanagawaRegionIds = ['yokohama'] as const;
