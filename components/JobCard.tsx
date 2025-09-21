import React from 'react';
import Image from 'next/image';
import { MapPin, Clock, Zap } from 'lucide-react';
import { Job } from '@/types';
import { RATING_ICONS } from '@/lib/constants';

interface JobCardProps {
  job: Job;
  onClick: () => void;
}

const JobCard: React.FC<JobCardProps> = ({ job, onClick }) => {
  const totalSalary = job.salary.base + (job.salary.bonus || 0);
  const hasBonus = job.salary.bonus && job.salary.bonus > 0;

  return (
    <div 
      className="card cursor-pointer transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 h-[280px] flex flex-col"
      onClick={onClick}
    >
      {job.isUrgent && (
        <div className="flex items-center mb-2">
          <Zap className="w-4 h-4 text-orange-500 mr-1" />
          <span className="text-xs font-medium text-orange-500">急募</span>
        </div>
      )}
      
      <div className="relative w-full h-32 rounded-lg overflow-hidden mb-3 flex-shrink-0">
        <Image
          src={job.imageUrl}
          alt={job.shopName}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-2 right-2 text-lg">
          {RATING_ICONS[job.shopRating]}
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-between space-y-2">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-h-[40px]">
            <h3 className="font-bold text-gray-900 text-sm line-clamp-2">{job.title}</h3>
            <p className="text-xs text-gray-600 line-clamp-1">{job.shopName}</p>
          </div>
          <div className="text-right ml-2 flex-shrink-0">
            <div className="flex items-center space-x-1">
              <span className={`text-lg font-bold ${hasBonus ? 'text-primary-blue' : 'text-primary-blue'}`}>
                ¥{job.salary.base.toLocaleString()}
              </span>
              {hasBonus && job.salary.bonus && (
                <span className="text-sm font-bold text-bonus-green">
                  +¥{job.salary.bonus.toLocaleString()}
                </span>
              )}
            </div>
            <div className="text-xs text-gray-500">時給</div>
          </div>
        </div>

        <div className="flex items-center text-xs text-gray-500 space-x-3 mt-auto">
          <div className="flex items-center">
            <MapPin className="w-3 h-3 mr-1" />
            <span className="line-clamp-1">{job.location.station} 徒歩{job.location.walkingMinutes}分</span>
          </div>
          <div className="flex items-center">
            <Clock className="w-3 h-3 mr-1" />
            <span>{job.workTime.start}-{job.workTime.end}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobCard;

