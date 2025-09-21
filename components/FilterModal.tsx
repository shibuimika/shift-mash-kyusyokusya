import React, { useState } from 'react';
import { X, Star } from 'lucide-react';
import { ShopRating } from '@/types';
import { RATING_ICONS, RATING_LABELS } from '@/lib/constants';

export interface FilterOptions {
  keyword: string;
  minSalary: number | null;
  maxDistance: number | null;
  rating: ShopRating | null;
}

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterOptions;
  onApplyFilters: (filters: FilterOptions) => void;
}

const FilterModal: React.FC<FilterModalProps> = ({
  isOpen,
  onClose,
  filters,
  onApplyFilters,
}) => {
  const [localFilters, setLocalFilters] = useState<FilterOptions>(filters);

  if (!isOpen) return null;

  const handleApply = () => {
    onApplyFilters(localFilters);
    onClose();
  };

  const handleReset = () => {
    const resetFilters: FilterOptions = {
      keyword: '',
      minSalary: null,
      maxDistance: null,
      rating: null,
    };
    setLocalFilters(resetFilters);
  };

  const salaryOptions = [
    { value: null, label: '指定なし' },
    { value: 1000, label: '1,000円以上' },
    { value: 1200, label: '1,200円以上' },
    { value: 1400, label: '1,400円以上' },
    { value: 1600, label: '1,600円以上' },
  ];

  const distanceOptions = [
    { value: null, label: '指定なし' },
    { value: 0.3, label: '300m以内' },
    { value: 0.5, label: '500m以内' },
    { value: 1.0, label: '1km以内' },
    { value: 2.0, label: '2km以内' },
  ];

  const ratingOptions: { value: ShopRating | null; label: string; icon?: string }[] = [
    { value: null, label: '指定なし' },
    { value: 'sunny', label: RATING_LABELS.sunny, icon: RATING_ICONS.sunny },
    { value: 'cloudy', label: RATING_LABELS.cloudy, icon: RATING_ICONS.cloudy },
    { value: 'rainy', label: RATING_LABELS.rainy, icon: RATING_ICONS.rainy },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-end" onClick={onClose}>
      <div 
        className="w-full bg-white rounded-t-2xl max-h-[85vh] overflow-y-auto animate-slide-in safe-area-bottom modal-scroll"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ヘッダー */}
        <div className="sticky top-0 bg-white border-b border-gray-100 p-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">絞り込み</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <div className="p-4 space-y-6">
          {/* キーワード */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              キーワード
            </label>
            <input
              type="text"
              value={localFilters.keyword}
              onChange={(e) => setLocalFilters(prev => ({ ...prev, keyword: e.target.value }))}
              placeholder="店舗名、職種、立地など"
              className="w-full p-4 text-base border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck="false"
            />
          </div>

          {/* 最低時給 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              最低時給
            </label>
            <div className="space-y-1">
              {salaryOptions.map((option) => (
                <label key={option.value} className="flex items-center p-3 -m-3 rounded-xl hover:bg-gray-50 active:bg-gray-100 transition-colors cursor-pointer">
                  <input
                    type="radio"
                    name="minSalary"
                    checked={localFilters.minSalary === option.value}
                    onChange={() => setLocalFilters(prev => ({ ...prev, minSalary: option.value }))}
                    className="mr-4 w-5 h-5 text-primary-blue focus:ring-primary-blue focus:ring-2"
                  />
                  <span className="text-gray-700 text-base select-none">{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* 最大距離 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              最大距離
            </label>
            <div className="space-y-1">
              {distanceOptions.map((option) => (
                <label key={option.value} className="flex items-center p-3 -m-3 rounded-xl hover:bg-gray-50 active:bg-gray-100 transition-colors cursor-pointer">
                  <input
                    type="radio"
                    name="maxDistance"
                    checked={localFilters.maxDistance === option.value}
                    onChange={() => setLocalFilters(prev => ({ ...prev, maxDistance: option.value }))}
                    className="mr-4 w-5 h-5 text-primary-blue focus:ring-primary-blue focus:ring-2"
                  />
                  <span className="text-gray-700 text-base select-none">{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* 店舗評価 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              店舗評価
            </label>
            <div className="space-y-1">
              {ratingOptions.map((option) => (
                <label key={option.value || 'none'} className="flex items-center p-3 -m-3 rounded-xl hover:bg-gray-50 active:bg-gray-100 transition-colors cursor-pointer">
                  <input
                    type="radio"
                    name="rating"
                    checked={localFilters.rating === option.value}
                    onChange={() => setLocalFilters(prev => ({ ...prev, rating: option.value }))}
                    className="mr-4 w-5 h-5 text-primary-blue focus:ring-primary-blue focus:ring-2"
                  />
                  <div className="flex items-center">
                    {option.icon && <span className="mr-3 text-xl">{option.icon}</span>}
                    <span className="text-gray-700 text-base select-none">{option.label}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* ボタン */}
        <div className="sticky bottom-0 bg-white border-t border-gray-100 p-4 space-y-3 pb-safe-area-bottom">
          <button
            onClick={handleApply}
            className="w-full btn-primary py-4 text-lg font-bold"
          >
            絞り込みを適用
          </button>
          <button
            onClick={handleReset}
            className="w-full btn-secondary py-4 text-lg font-bold"
          >
            リセット
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterModal;
