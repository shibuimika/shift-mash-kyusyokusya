import React from 'react';
import { format, addDays, isToday, isTomorrow } from 'date-fns';
import { ja } from 'date-fns/locale';

interface DateSelectorProps {
  selectedDate: string | null;
  onDateSelect: (date: string | null) => void;
}

const DateSelector: React.FC<DateSelectorProps> = ({ selectedDate, onDateSelect }) => {
  const today = new Date();
  const dates = Array.from({ length: 7 }, (_, i) => addDays(today, i));

  const formatDateDisplay = (date: Date) => {
    if (isToday(date)) return '今日';
    if (isTomorrow(date)) return '明日';
    return format(date, 'M/d', { locale: ja });
  };

  const formatWeekday = (date: Date) => {
    return format(date, 'E', { locale: ja });
  };

  return (
    <div className="p-4 bg-white">
      <div className="flex space-x-3 overflow-x-auto scroll-container">
        <button
          onClick={() => onDateSelect(null)}
          className={`flex-shrink-0 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
            selectedDate === null
              ? 'bg-primary-blue text-white'
              : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
          }`}
        >
          すべて
        </button>
        {dates.map((date) => {
          const dateStr = format(date, 'yyyy-MM-dd');
          const isSelected = selectedDate === dateStr;
          
          return (
            <button
              key={dateStr}
              onClick={() => onDateSelect(dateStr)}
              className={`flex-shrink-0 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 min-w-[60px] ${
                isSelected
                  ? 'bg-primary-blue text-white'
                  : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
              }`}
            >
              <div className="text-center">
                <div className="font-bold">{formatDateDisplay(date)}</div>
                <div className="text-xs opacity-75">{formatWeekday(date)}</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default DateSelector;

