import React from 'react';
import { ChevronRight } from 'lucide-react';
import { JobCategory, Job } from '@/types';
import { JOB_CATEGORIES } from '@/lib/constants';
import JobCard from './JobCard';

interface CategorySectionProps {
  category: JobCategory;
  jobs: Job[];
  onJobClick: (jobId: string) => void;
  onViewAll: (category: JobCategory) => void;
}

const CategorySection: React.FC<CategorySectionProps> = ({
  category,
  jobs,
  onJobClick,
  onViewAll,
}) => {
  if (jobs.length === 0) return null;

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between px-4 mb-3">
        <h2 className="text-lg font-bold text-gray-900">
          {JOB_CATEGORIES[category]}
        </h2>
        <button
          onClick={() => onViewAll(category)}
          className="flex items-center text-sm text-primary-blue font-medium hover:text-blue-600 transition-colors"
        >
          すべて見る
          <ChevronRight className="w-4 h-4 ml-1" />
        </button>
      </div>
      
      <div className="flex space-x-4 overflow-x-auto scroll-container px-4">
        {jobs.slice(0, 5).map((job) => (
          <div key={job.id} className="flex-shrink-0 w-64">
            <JobCard
              job={job}
              onClick={() => onJobClick(job.id)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategorySection;

