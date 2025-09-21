import React, { useState, useEffect } from 'react';
import { Search, Filter } from 'lucide-react';
import { FilterOptions } from './FilterModal';

interface SearchBarProps {
  onSearch: (query: string) => void;
  onFilterToggle: () => void;
  filters: FilterOptions;
  searchQuery: string;
}

const SearchBar: React.FC<SearchBarProps> = ({ 
  onSearch, 
  onFilterToggle, 
  filters,
  searchQuery 
}) => {
  const [query, setQuery] = useState(searchQuery);

  useEffect(() => {
    setQuery(searchQuery);
  }, [searchQuery]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  const hasActiveFilters = filters.minSalary !== null || 
                          filters.maxDistance !== null || 
                          filters.rating !== null;

  return (
    <div className="p-4 bg-white border-b border-gray-100">
      <form onSubmit={handleSearch} className="relative">
        <div className="flex items-center space-x-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="キーワード・業種・立地で検索"
              className="w-full pl-10 pr-4 py-3 text-base bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck="false"
            />
          </div>
          <button
            type="button"
            onClick={onFilterToggle}
            className={`p-3 border border-gray-200 rounded-xl transition-colors relative ${
              hasActiveFilters 
                ? 'bg-primary-blue text-white' 
                : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Filter className="w-5 h-5" />
            {hasActiveFilters && (
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchBar;

