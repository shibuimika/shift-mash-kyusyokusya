import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/router';
import Layout from '@/components/Layout';
import SearchBar from '@/components/SearchBar';
import DateSelector from '@/components/DateSelector';
import CategorySection from '@/components/CategorySection';
import JobCard from '@/components/JobCard';
import FilterModal, { FilterOptions } from '@/components/FilterModal';
import { MOCK_JOBS, getJobsByCategory, getJobsByDate } from '@/data/mockData';
import { JobCategory } from '@/types';

const Home: React.FC = () => {
  const router = useRouter();
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilter, setShowFilter] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>({
    keyword: '',
    minSalary: null,
    maxDistance: null,
    rating: null,
  });

  // 日付でフィルタリングされた求人
  const filteredJobs = useMemo(() => {
    if (selectedDate) {
      return getJobsByDate(selectedDate);
    }
    return MOCK_JOBS;
  }, [selectedDate]);

  // 検索クエリとフィルターでさらにフィルタリング
  const searchedJobs = useMemo(() => {
    let jobs = [...filteredJobs];
    
    // キーワード検索（検索バーとフィルターの両方を考慮）
    const combinedKeyword = searchQuery || filters.keyword;
    if (combinedKeyword.trim()) {
      const query = combinedKeyword.toLowerCase();
      jobs = jobs.filter(job => 
        job.title.toLowerCase().includes(query) ||
        job.shopName.toLowerCase().includes(query) ||
        job.location.address.toLowerCase().includes(query) ||
        job.location.station.toLowerCase().includes(query) ||
        job.description.toLowerCase().includes(query)
      );
    }
    
    // 最低時給フィルター
    if (filters.minSalary !== null) {
      jobs = jobs.filter(job => {
        const totalSalary = job.salary.base + (job.salary.bonus || 0);
        return totalSalary >= filters.minSalary!;
      });
    }
    
    // 最大距離フィルター
    if (filters.maxDistance !== null) {
      jobs = jobs.filter(job => job.location.distance <= filters.maxDistance!);
    }
    
    // 店舗評価フィルター
    if (filters.rating !== null) {
      jobs = jobs.filter(job => job.shopRating === filters.rating);
    }
    
    return jobs;
  }, [filteredJobs, searchQuery, filters]);

  // カテゴリ別に求人をグループ化
  const jobsByCategory = useMemo(() => {
    const categories: JobCategory[] = ['restaurant', 'office', 'retail', 'warehouse', 'event', 'callcenter'];
    const result: { [key in JobCategory]: any[] } = {
      restaurant: [],
      office: [],
      retail: [],
      warehouse: [],
      event: [],
      callcenter: [],
    };

    categories.forEach(category => {
      result[category] = searchedJobs.filter(job => job.category === category);
    });

    return result;
  }, [searchedJobs]);

  const handleJobClick = (jobId: string) => {
    router.push(`/job/${jobId}`);
  };

  const handleViewAllCategory = (category: JobCategory) => {
    router.push(`/jobs?category=${category}`);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleFilterToggle = () => {
    setShowFilter(!showFilter);
  };

  const handleApplyFilters = (newFilters: FilterOptions) => {
    setFilters(newFilters);
    // フィルターのキーワードが設定されている場合は検索クエリもクリア
    if (newFilters.keyword) {
      setSearchQuery('');
    }
  };

  return (
    <Layout title="SHIFT MASH - ホーム">
      <div className="pb-safe-area-bottom">
        {/* 検索バー */}
        <SearchBar 
          onSearch={handleSearch} 
          onFilterToggle={handleFilterToggle}
          filters={filters}
          searchQuery={searchQuery}
        />
        
        {/* 日付セレクター */}
        <DateSelector 
          selectedDate={selectedDate} 
          onDateSelect={setSelectedDate} 
        />

        {/* 選択された日付の求人を表示 */}
        {selectedDate ? (
          <div className="p-4">
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              {selectedDate} の求人 ({searchedJobs.length}件)
            </h2>
            <div className="grid gap-4">
              {searchedJobs.map(job => (
                <div key={job.id} className="w-full">
                  <JobCard job={job} onClick={() => handleJobClick(job.id)} />
                </div>
              ))}
            </div>
            {searchedJobs.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <p>該当する求人が見つかりませんでした</p>
              </div>
            )}
          </div>
        ) : (
          /* カテゴリ別セクション */
          <div className="pb-4">
            {(Object.keys(jobsByCategory) as JobCategory[]).map(category => (
              <CategorySection
                key={category}
                category={category}
                jobs={jobsByCategory[category]}
                onJobClick={handleJobClick}
                onViewAll={handleViewAllCategory}
              />
            ))}
          </div>
        )}

        {/* フィルターモーダル */}
        <FilterModal
          isOpen={showFilter}
          onClose={() => setShowFilter(false)}
          filters={filters}
          onApplyFilters={handleApplyFilters}
        />
      </div>
    </Layout>
  );
};

export default Home;
