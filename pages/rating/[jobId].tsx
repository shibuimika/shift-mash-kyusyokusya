import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { GetStaticProps, GetStaticPaths } from 'next';
import { ArrowLeft, Send } from 'lucide-react';
import Layout from '@/components/Layout';
import { Job, ShopRating } from '@/types';
import { MOCK_JOBS, getJobById } from '@/data/mockData';
import { RATING_LABELS } from '@/lib/constants';

interface RatingPageProps {
  job: Job | null;
}

const RatingPage: React.FC<RatingPageProps> = ({ job }) => {
  const router = useRouter();
  const [selectedRating, setSelectedRating] = useState<ShopRating | null>(null);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!job) {
    return (
      <Layout title="店舗評価">
        <div className="p-4 text-center">
          <p className="text-gray-500">求人情報が見つかりませんでした</p>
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

  const handleRatingSelect = (rating: ShopRating) => {
    setSelectedRating(rating);
  };

  const handleSubmit = async () => {
    if (!selectedRating) return;

    setIsSubmitting(true);
    
    // 評価送信処理のシミュレーション
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsSubmitting(false);
    setSubmitted(true);
  };

  const handleBack = () => {
    router.back();
  };

  const handleGoHome = () => {
    router.push('/');
  };

  if (submitted) {
    return (
      <Layout title="評価完了">
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
          <div className="text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Send className="w-10 h-10 text-green-500" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              評価を送信しました
            </h1>
            <p className="text-gray-600 mb-8">
              貴重なご意見をありがとうございました。<br />
              今後のサービス向上に活用させていただきます。
            </p>
            <button
              onClick={handleGoHome}
              className="btn-primary px-8 py-3 text-lg"
            >
              ホームに戻る
            </button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title={`${job.shopName} - 店舗評価`}>
      <div className="min-h-screen bg-gray-50">
        {/* ヘッダー */}
        <div className="bg-white border-b border-gray-100 p-4">
          <div className="flex items-center justify-between">
            <button
              onClick={handleBack}
              className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              戻る
            </button>
            <h1 className="font-bold text-gray-900">店舗評価</h1>
            <div className="w-8"></div> {/* スペーサー */}
          </div>
        </div>

        <div className="p-4 space-y-6">
          {/* 店舗情報 */}
          <div className="card">
            <h3 className="font-bold text-gray-900 mb-3">勤務先</h3>
            <div className="space-y-2">
              <p className="font-medium text-lg">{job.shopName}</p>
              <p className="text-gray-600">{job.title}</p>
              <p className="text-sm text-gray-500">
                {job.workDate} {job.workTime.start} - {job.workTime.end}
              </p>
            </div>
          </div>

          {/* 評価選択 */}
          <div className="card">
            <h3 className="font-bold text-gray-900 mb-4">
              この店舗での勤務はいかがでしたか？
            </h3>
            
            <div className="space-y-3">
              {(['sunny', 'cloudy', 'rainy'] as ShopRating[]).map((rating) => (
                <button
                  key={rating}
                  onClick={() => handleRatingSelect(rating)}
                  className={`w-full p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                    selectedRating === rating
                      ? 'border-primary-blue bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className="text-3xl">
                      {rating === 'sunny' && '☀️'}
                      {rating === 'cloudy' && '☁️'}
                      {rating === 'rainy' && '☂️'}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        {RATING_LABELS[rating]}
                      </p>
                      <p className="text-sm text-gray-600">
                        {rating === 'sunny' && '働きやすい環境でした'}
                        {rating === 'cloudy' && '普通の職場でした'}
                        {rating === 'rainy' && '改善が必要だと思います'}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* コメント入力 */}
          <div className="card">
            <h3 className="font-bold text-gray-900 mb-3">
              コメント（任意）
            </h3>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="具体的な感想やご意見をお聞かせください..."
              rows={4}
              className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent resize-none"
              maxLength={500}
            />
            <div className="text-right mt-2">
              <span className="text-xs text-gray-500">
                {comment.length}/500文字
              </span>
            </div>
          </div>
        </div>

        {/* 送信ボタン */}
        <div className="sticky bottom-0 bg-white border-t border-gray-100 p-4 safe-area-bottom">
          <button
            onClick={handleSubmit}
            disabled={!selectedRating || isSubmitting}
            className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-200 flex items-center justify-center ${
              !selectedRating || isSubmitting
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-primary-blue text-white hover:bg-blue-600 active:scale-[0.98]'
            }`}
          >
            <Send className="w-5 h-5 mr-2" />
            {isSubmitting ? '送信中...' : '評価を送信する'}
          </button>
        </div>
      </div>
    </Layout>
  );
};

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = MOCK_JOBS.map((job) => ({
    params: { jobId: job.id },
  }));

  return {
    paths,
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const job = params?.jobId ? getJobById(params.jobId as string) : null;

  return {
    props: {
      job,
    },
  };
};

export default RatingPage;

