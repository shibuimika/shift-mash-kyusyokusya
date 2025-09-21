import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { GetStaticProps, GetStaticPaths } from 'next';
import Image from 'next/image';
import { ArrowLeft, MapPin, Clock, User, Shirt, Star, Zap } from 'lucide-react';
import Layout from '@/components/Layout';
import { Job } from '@/types';
import { MOCK_JOBS, getJobById } from '@/data/mockData';
import { RATING_ICONS, RATING_LABELS } from '@/lib/constants';

interface JobDetailPageProps {
  job: Job | null;
}

const JobDetailPage: React.FC<JobDetailPageProps> = ({ job }) => {
  const router = useRouter();
  const [isApplying, setIsApplying] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  if (!job) {
    return (
      <Layout title="求人が見つかりません">
        <div className="p-4 text-center">
          <p className="text-gray-500">求人が見つかりませんでした</p>
          <button
            onClick={() => router.push('/')}
            className="mt-4 btn-primary"
          >
            ホームに戻る
          </button>
        </div>
      </Layout>
    );
  }

  const handleApply = async () => {
    setIsApplying(true);
    
    // 応募処理のシミュレーション
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsApplying(false);
    setShowSuccessToast(true);
    
    // 3秒後にトーストを非表示
    setTimeout(() => {
      setShowSuccessToast(false);
    }, 3000);
  };

  const handleBack = () => {
    router.back();
  };

  const totalSalary = job.salary.base + (job.salary.bonus || 0);
  const hasBonus = job.salary.bonus && job.salary.bonus > 0;

  return (
    <Layout title={`${job.title} - ${job.shopName}`}>
      <div className="relative">
        {/* ヘッダー */}
        <div className="sticky top-0 z-10 bg-white border-b border-gray-100 p-4">
          <button
            onClick={handleBack}
            className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            戻る
          </button>
        </div>

        {/* メイン画像 */}
        <div className="relative w-full h-48">
          <Image
            src={job.imageUrl}
            alt={job.shopName}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-sm">
            <span className="text-2xl">{RATING_ICONS[job.shopRating]}</span>
          </div>
          {job.isUrgent && (
            <div className="absolute top-4 left-4 bg-orange-500 text-white px-3 py-1 rounded-full flex items-center">
              <Zap className="w-4 h-4 mr-1" />
              <span className="text-sm font-medium">急募</span>
            </div>
          )}
        </div>

        {/* 求人情報 */}
        <div className="p-4 space-y-6">
          {/* 基本情報 */}
          <div>
            <h1 className="text-xl font-bold text-gray-900 mb-2">{job.title}</h1>
            <p className="text-lg text-gray-700 mb-3">{job.shopName}</p>
            
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center text-gray-600">
                <Star className="w-4 h-4 mr-1" />
                <span className="text-sm">{RATING_LABELS[job.shopRating]}</span>
              </div>
              <div className="text-right">
                <div className="flex items-center space-x-2">
                  <span className="text-2xl font-bold text-primary-blue">
                    ¥{job.salary.base.toLocaleString()}
                  </span>
                  {hasBonus && job.salary.bonus && (
                    <span className="text-lg font-bold text-bonus-green">
                      +¥{job.salary.bonus.toLocaleString()}
                    </span>
                  )}
                </div>
                <div className="text-sm text-gray-500">時給</div>
              </div>
            </div>
          </div>

          {/* 立地情報 */}
          <div className="card">
            <h3 className="font-bold text-gray-900 mb-3 flex items-center">
              <MapPin className="w-5 h-5 mr-2 text-gray-600" />
              立地・アクセス
            </h3>
            <div className="space-y-2">
              <p className="text-sm text-gray-700">{job.location.address}</p>
              <p className="text-sm text-gray-600">
                {job.location.station} 徒歩{job.location.walkingMinutes}分
              </p>
              <p className="text-xs text-gray-500">
                距離: 約{job.location.distance}km
              </p>
            </div>
          </div>

          {/* 勤務条件 */}
          <div className="card">
            <h3 className="font-bold text-gray-900 mb-3 flex items-center">
              <Clock className="w-5 h-5 mr-2 text-gray-600" />
              勤務条件
            </h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium text-gray-700 mb-1">勤務日時</p>
                <p className="text-sm text-gray-600">
                  {job.workDate} {job.workTime.start} - {job.workTime.end}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700 mb-1">服装</p>
                <p className="text-sm text-gray-600">{job.dresscode}</p>
              </div>
            </div>
          </div>

          {/* 業務内容 */}
          <div className="card">
            <h3 className="font-bold text-gray-900 mb-3 flex items-center">
              <User className="w-5 h-5 mr-2 text-gray-600" />
              業務内容
            </h3>
            <p className="text-sm text-gray-700 mb-3">{job.description}</p>
            
            {job.requirements.length > 0 && (
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">必要スキル・条件</p>
                <ul className="space-y-1">
                  {job.requirements.map((req, index) => (
                    <li key={index} className="text-sm text-gray-600 flex items-start">
                      <span className="w-2 h-2 bg-primary-blue rounded-full mt-2 mr-2 flex-shrink-0"></span>
                      {req}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* 報酬詳細 */}
          <div className="card">
            <h3 className="font-bold text-gray-900 mb-3">報酬詳細</h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">基本時給</span>
                <span className="text-sm font-medium text-primary-blue">
                  ¥{job.salary.base.toLocaleString()}
                </span>
              </div>
              {hasBonus && job.salary.bonus && (
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">上乗せ</span>
                  <span className="text-sm font-medium text-bonus-green">
                    +¥{job.salary.bonus.toLocaleString()}
                  </span>
                </div>
              )}
              <div className="border-t pt-2">
                <div className="flex justify-between items-center">
                  <span className="text-base font-bold text-gray-900">合計時給</span>
                  <span className="text-lg font-bold text-gray-900">
                    ¥{totalSalary.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 応募ボタン */}
        <div className="sticky bottom-0 bg-white border-t border-gray-100 p-4 safe-area-bottom">
          <button
            onClick={handleApply}
            disabled={isApplying}
            className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-200 ${
              isApplying
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-primary-blue text-white hover:bg-blue-600 active:scale-[0.98]'
            }`}
          >
            {isApplying ? '応募中...' : 'この求人に応募する'}
          </button>
        </div>

        {/* 成功トースト */}
        {showSuccessToast && (
          <div className="fixed top-4 left-4 right-4 z-50 mx-auto max-w-md">
            <div className="bg-green-500 text-white p-4 rounded-xl shadow-lg animate-slide-in">
              <p className="font-medium text-center">応募が完了しました！</p>
              <p className="text-sm text-center mt-1">店舗からの連絡をお待ちください。</p>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = MOCK_JOBS.map((job) => ({
    params: { id: job.id },
  }));

  return {
    paths,
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const job = params?.id ? getJobById(params.id as string) : null;

  return {
    props: {
      job,
    },
  };
};

export default JobDetailPage;

