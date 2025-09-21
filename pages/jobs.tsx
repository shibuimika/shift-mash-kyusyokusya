import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/router';
import { ArrowLeft, Filter } from 'lucide-react';
import Layout from '@/components/Layout';
import JobCard from '@/components/JobCard';
import FilterModal, { FilterOptions } from '@/components/FilterModal';
import { MOCK_JOBS } from '@/data/mockData';
import { JobCategory } from '@/types';
import { JOB_CATEGORIES } from '@/lib/constants';

const JobsPage: React.FC = () => {
  const router = useRouter();
  const { category } = router.query;
  const [sortBy, setSortBy] = useState<'date' | 'salary' | 'distance'>('date');
  const [showFilter, setShowFilter] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>({
    keyword: '',
    minSalary: null,
    maxDistance: null,
    rating: null,
  });

  // カテゴリとフィルターでフィルタリング
  const filteredJobs = useMemo(() => {
    let jobs = [...MOCK_JOBS];
    
    // カテゴリフィルター
    if (category && typeof category === 'string') {
      jobs = jobs.filter(job => job.category === category);
    }
    
    // キーワード検索
    if (filters.keyword.trim()) {
      const query = filters.keyword.toLowerCase();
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
  }, [category, filters]);

  // ソート
  const sortedJobs = useMemo(() => {
    const jobs = [...filteredJobs];
    
    switch (sortBy) {
      case 'salary':
        return jobs.sort((a, b) => {
          const totalA = a.salary.base + (a.salary.bonus || 0);
          const totalB = b.salary.base + (b.salary.bonus || 0);
          return totalB - totalA;
        });
      case 'distance':
        return jobs.sort((a, b) => a.location.distance - b.location.distance);
      case 'date':
      default:
        return jobs.sort((a, b) => new Date(a.workDate).getTime() - new Date(b.workDate).getTime());
    }
  }, [filteredJobs, sortBy]);

  const handleJobClick = (jobId: string) => {
    router.push(`/job/${jobId}`);
  };

  const handleBack = () => {
    router.back();
  };

  const handleApplyFilters = (newFilters: FilterOptions) => {
    setFilters(newFilters);
  };

  const hasActiveFilters = filters.keyword.trim() !== '' ||
                          filters.minSalary !== null || 
                          filters.maxDistance !== null || 
                          filters.rating !== null;

  const categoryName = category && typeof category === 'string' 
    ? JOB_CATEGORIES[category as JobCategory] 
    : 'すべての求人';

  return (
    <Layout title={`${categoryName} - 求人一覧`}>
      <div>
        {/* ヘッダー */}
        <div className="sticky top-0 z-10 bg-white border-b border-gray-100 p-4">
          <div className="flex items-center justify-between">
            <button
              onClick={handleBack}
              className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              戻る
            </button>
            <h1 className="font-bold text-gray-900">{categoryName}</h1>
            <div className="w-8"></div> {/* スペーサー */}
          </div>
        </div>

        {/* ソート・フィルター */}
        <div className="bg-white border-b border-gray-100 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">
                {sortedJobs.length}件の求人
              </span>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowFilter(true)}
                className={`p-2 border border-gray-200 rounded-lg transition-colors relative ${
                  hasActiveFilters 
                    ? 'bg-primary-blue text-white' 
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Filter className="w-4 h-4" />
                {hasActiveFilters && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
                )}
              </button>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'date' | 'salary' | 'distance')}
                className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-blue"
              >
                <option value="date">日付順</option>
                <option value="salary">時給順</option>
                <option value="distance">距離順</option>
              </select>
            </div>
          </div>
        </div>

        {/* 求人一覧 */}
        <div className="p-4 pb-safe-area-bottom">
          {sortedJobs.length > 0 ? (
            <div className="space-y-4">
              {sortedJobs.map(job => (
                <JobCard
                  key={job.id}
                  job={job}
                  onClick={() => handleJobClick(job.id)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Filter className="w-12 h-12 mx-auto" />
              </div>
              <p className="text-gray-500 text-lg font-medium mb-2">
                求人が見つかりませんでした
              </p>
              <p className="text-gray-400 text-sm">
                条件を変更して再度お試しください
              </p>
            </div>
          )}
        </div>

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

export default JobsPage;

