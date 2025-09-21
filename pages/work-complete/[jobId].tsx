import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { GetStaticProps, GetStaticPaths } from 'next';
import { CheckCircle, CreditCard, ArrowLeft, Zap } from 'lucide-react';
import Layout from '@/components/Layout';
import { Job } from '@/types';
import { MOCK_JOBS, getJobById } from '@/data/mockData';

interface WorkCompletePageProps {
  job: Job | null;
}

const WorkCompletePage: React.FC<WorkCompletePageProps> = ({ job }) => {
  const router = useRouter();
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentCompleted, setPaymentCompleted] = useState(false);

  if (!job) {
    return (
      <Layout title="勤務完了">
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

  const totalSalary = job.salary.base + (job.salary.bonus || 0);
  const workHours = calculateWorkHours(job.workTime.start, job.workTime.end);
  const totalPayment = Math.round(totalSalary * workHours);

  const handleInstantPayment = async () => {
    setIsProcessingPayment(true);
    
    // 即払い処理のシミュレーション
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsProcessingPayment(false);
    setPaymentCompleted(true);
  };

  const handleRating = () => {
    router.push(`/rating/${job.id}`);
  };

  const handleBack = () => {
    router.push('/');
  };

  return (
    <Layout title="勤務完了 - 即払い">
      <div className="min-h-screen bg-gray-50">
        {/* ヘッダー */}
        <div className="bg-white border-b border-gray-100 p-4">
          <button
            onClick={handleBack}
            className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            ホームに戻る
          </button>
        </div>

        <div className="p-4 space-y-6">
          {!paymentCompleted ? (
            <>
              {/* 勤務完了メッセージ */}
              <div className="text-center py-8">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-12 h-12 text-green-500" />
                </div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                  お疲れさまでした！
                </h1>
                <p className="text-gray-600">
                  勤務が完了しました
                </p>
              </div>

              {/* 勤務詳細 */}
              <div className="card">
                <h3 className="font-bold text-gray-900 mb-4">勤務詳細</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">店舗名</span>
                    <span className="font-medium">{job.shopName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">職種</span>
                    <span className="font-medium">{job.title}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">勤務日</span>
                    <span className="font-medium">{job.workDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">勤務時間</span>
                    <span className="font-medium">
                      {job.workTime.start} - {job.workTime.end} ({workHours}時間)
                    </span>
                  </div>
                </div>
              </div>

              {/* 報酬詳細 */}
              <div className="card">
                <h3 className="font-bold text-gray-900 mb-4">報酬詳細</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">基本時給</span>
                    <span className="font-medium text-primary-blue">
                      ¥{job.salary.base.toLocaleString()}
                    </span>
                  </div>
                  {job.salary.bonus && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">上乗せ</span>
                      <span className="font-medium text-bonus-green">
                        +¥{job.salary.bonus.toLocaleString()}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-gray-600">勤務時間</span>
                    <span className="font-medium">{workHours}時間</span>
                  </div>
                  <div className="border-t pt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-gray-900">合計金額</span>
                      <span className="text-2xl font-bold text-green-600">
                        ¥{totalPayment.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 即払いボタン */}
              <div className="space-y-3">
                <button
                  onClick={handleInstantPayment}
                  disabled={isProcessingPayment}
                  className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-200 flex items-center justify-center ${
                    isProcessingPayment
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-green-500 text-white hover:bg-green-600 active:scale-[0.98]'
                  }`}
                >
                  <Zap className="w-5 h-5 mr-2" />
                  {isProcessingPayment ? '処理中...' : '即払い受取'}
                </button>
                
                <p className="text-xs text-gray-500 text-center">
                  即払い手数料: 無料 | 受取まで約1-2分
                </p>
              </div>
            </>
          ) : (
            <>
              {/* 即払い完了メッセージ */}
              <div className="text-center py-8">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                  <CreditCard className="w-12 h-12 text-green-500" />
                </div>
                <h1 className="text-2xl font-bold text-green-600 mb-2">
                  即払い完了！
                </h1>
                <p className="text-gray-600 mb-4">
                  ¥{totalPayment.toLocaleString()} を受け取りました
                </p>
                <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                  <p className="text-sm text-green-700">
                    登録されたアカウントに振り込まれました。
                    <br />
                    確認メールをお送りしています。
                  </p>
                </div>
              </div>

              {/* 店舗評価へのボタン */}
              <div className="space-y-3">
                <button
                  onClick={handleRating}
                  className="w-full btn-primary py-4 text-lg"
                >
                  店舗を評価する
                </button>
                
                <button
                  onClick={handleBack}
                  className="w-full btn-secondary py-4 text-lg"
                >
                  ホームに戻る
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </Layout>
  );
};

// 勤務時間を計算する関数
function calculateWorkHours(startTime: string, endTime: string): number {
  const [startHour, startMinute] = startTime.split(':').map(Number);
  const [endHour, endMinute] = endTime.split(':').map(Number);
  
  const startMinutes = startHour * 60 + startMinute;
  let endMinutes = endHour * 60 + endMinute;
  
  // 日をまたぐ場合の処理
  if (endMinutes < startMinutes) {
    endMinutes += 24 * 60;
  }
  
  const diffMinutes = endMinutes - startMinutes;
  return Math.round((diffMinutes / 60) * 10) / 10; // 小数点第1位まで
}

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

export default WorkCompletePage;

