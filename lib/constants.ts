import { JobCategory } from '@/types';

export const JOB_CATEGORIES = {
  restaurant: '飲食系',
  office: '事務系',
  retail: '販売・接客',
  warehouse: '軽作業',
  event: 'イベント',
  callcenter: 'コールセンター',
} as const;

export const RATING_LABELS = {
  sunny: '良い',
  cloudy: '普通',
  rainy: '改善が必要',
} as const;

export const RATING_ICONS = {
  sunny: '☀️',
  cloudy: '☁️',
  rainy: '☂️',
} as const;

export const SEARCH_FILTERS = {
  keywords: 'キーワード',
  category: '業種',
  location: '立地',
  salary: '報酬',
  distance: '距離',
} as const;

export const DATE_RANGE_DAYS = 7; // 1週間分の日付カードを表示

export const ANIMATION_DURATION = 300; // ms

