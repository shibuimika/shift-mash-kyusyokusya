import { Job, JobCategory } from '@/types';

export const MOCK_JOBS: Job[] = [
  // 飲食系
  {
    id: '1',
    title: 'ホールスタッフ',
    shopName: 'カフェ ブルーム',
    category: 'restaurant',
    location: {
      address: '東京都渋谷区神南1-1-1',
      station: '渋谷駅',
      walkingMinutes: 3,
      distance: 0.2,
    },
    salary: {
      base: 1200,
      bonus: 300,
    },
    workDate: '2025-09-22',
    workTime: {
      start: '11:00',
      end: '15:00',
    },
    description: '注文取り、配膳、レジ業務',
    requirements: ['接客経験歓迎', '笑顔で対応できる方'],
    dresscode: '制服貸与',
    imageUrl: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400',
    shopRating: 'sunny',
    isUrgent: true,
  },
  {
    id: '2',
    title: 'キッチンスタッフ',
    shopName: 'ラーメン龍',
    category: 'restaurant',
    location: {
      address: '東京都新宿区歌舞伎町1-2-3',
      station: '新宿駅',
      walkingMinutes: 5,
      distance: 0.4,
    },
    salary: {
      base: 1300,
      bonus: 100,
    },
    workDate: '2025-09-22',
    workTime: {
      start: '18:00',
      end: '23:00',
    },
    description: '調理補助、皿洗い',
    requirements: ['体力に自信のある方'],
    dresscode: 'エプロン貸与',
    imageUrl: 'https://images.unsplash.com/photo-1623341214825-9f4f963727da?w=400',
    shopRating: 'cloudy',
  },
  {
    id: '3',
    title: 'バリスタ',
    shopName: 'スターバックス コーヒー',
    category: 'restaurant',
    location: {
      address: '東京都港区六本木6-1-1',
      station: '六本木駅',
      walkingMinutes: 2,
      distance: 0.1,
    },
    salary: {
      base: 1400,
      bonus: 200,
    },
    workDate: '2025-09-23',
    workTime: {
      start: '07:00',
      end: '12:00',
    },
    description: 'ドリンク作成、レジ対応',
    requirements: ['カフェ経験者優遇'],
    dresscode: '制服貸与',
    imageUrl: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=400',
    shopRating: 'sunny',
  },

  // 事務系
  {
    id: '4',
    title: 'データ入力',
    shopName: '株式会社テックソリューション',
    category: 'office',
    location: {
      address: '東京都千代田区丸の内1-1-1',
      station: '東京駅',
      walkingMinutes: 3,
      distance: 0.2,
    },
    salary: {
      base: 1100,
    },
    workDate: '2025-09-24',
    workTime: {
      start: '09:00',
      end: '17:00',
    },
    description: 'Excelでのデータ入力作業',
    requirements: ['PC基本操作', 'Excel使用経験'],
    dresscode: 'オフィスカジュアル',
    imageUrl: 'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=400',
    shopRating: 'sunny',
  },
  {
    id: '5',
    title: '受付業務',
    shopName: 'メディカルクリニック',
    category: 'office',
    location: {
      address: '東京都中央区銀座4-4-4',
      station: '銀座駅',
      walkingMinutes: 1,
      distance: 0.1,
    },
    salary: {
      base: 1250,
      bonus: 150,
    },
    workDate: '2025-09-25',
    workTime: {
      start: '08:30',
      end: '12:30',
    },
    description: '受付対応、電話応対',
    requirements: ['接客経験', '丁寧な言葉遣い'],
    dresscode: '制服貸与',
    imageUrl: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400',
    shopRating: 'cloudy',
  },

  // 販売・接客
  {
    id: '6',
    title: 'アパレル販売',
    shopName: 'ファッション ステラ',
    category: 'retail',
    location: {
      address: '東京都渋谷区表参道3-3-3',
      station: '表参道駅',
      walkingMinutes: 2,
      distance: 0.1,
    },
    salary: {
      base: 1350,
      bonus: 250,
    },
    workDate: '2025-09-26',
    workTime: {
      start: '10:00',
      end: '19:00',
    },
    description: '接客販売、レジ業務、商品整理',
    requirements: ['ファッションに興味のある方', '販売経験歓迎'],
    dresscode: '私服（センスの良い服装）',
    imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400',
    shopRating: 'sunny',
  },
  {
    id: '7',
    title: 'コンビニスタッフ',
    shopName: 'セブンイレブン',
    category: 'retail',
    location: {
      address: '東京都新宿区新宿2-2-2',
      station: '新宿三丁目駅',
      walkingMinutes: 1,
      distance: 0.1,
    },
    salary: {
      base: 1050,
    },
    workDate: '2025-09-22',
    workTime: {
      start: '22:00',
      end: '06:00',
    },
    description: 'レジ業務、商品陳列、清掃',
    requirements: ['夜勤可能な方'],
    dresscode: '制服貸与',
    imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400',
    shopRating: 'cloudy',
  },

  // 軽作業
  {
    id: '8',
    title: '倉庫内軽作業',
    shopName: 'ロジスティクス センター',
    category: 'warehouse',
    location: {
      address: '東京都江東区有明1-1-1',
      station: '有明駅',
      walkingMinutes: 10,
      distance: 0.8,
    },
    salary: {
      base: 1200,
      bonus: 300,
    },
    workDate: '2025-09-23',
    workTime: {
      start: '09:00',
      end: '18:00',
    },
    description: 'ピッキング、梱包作業',
    requirements: ['体力に自信のある方'],
    dresscode: '作業着貸与',
    imageUrl: 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=400',
    shopRating: 'sunny',
  },
  {
    id: '9',
    title: '引越し作業',
    shopName: 'サカイ引越センター',
    category: 'warehouse',
    location: {
      address: '東京都世田谷区三軒茶屋1-1-1',
      station: '三軒茶屋駅',
      walkingMinutes: 5,
      distance: 0.3,
    },
    salary: {
      base: 1500,
      bonus: 500,
    },
    workDate: '2025-09-24',
    workTime: {
      start: '08:00',
      end: '17:00',
    },
    description: '家具・家電の運搬作業',
    requirements: ['体力必須', '重量物運搬経験歓迎'],
    dresscode: '作業着貸与',
    imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
    shopRating: 'cloudy',
    isUrgent: true,
  },

  // イベント
  {
    id: '10',
    title: 'イベント設営',
    shopName: 'イベント プロダクション',
    category: 'event',
    location: {
      address: '東京都江東区豊洲2-2-2',
      station: '豊洲駅',
      walkingMinutes: 7,
      distance: 0.5,
    },
    salary: {
      base: 1400,
      bonus: 400,
    },
    workDate: '2025-09-25',
    workTime: {
      start: '06:00',
      end: '15:00',
    },
    description: 'ステージ設営、音響機材運搬',
    requirements: ['早朝勤務可能な方', '体力必須'],
    dresscode: '動きやすい服装',
    imageUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400',
    shopRating: 'sunny',
  },

  // コールセンター
  {
    id: '11',
    title: 'テレオペレーター',
    shopName: 'カスタマーサポート センター',
    category: 'callcenter',
    location: {
      address: '東京都品川区大崎1-1-1',
      station: '大崎駅',
      walkingMinutes: 3,
      distance: 0.2,
    },
    salary: {
      base: 1300,
      bonus: 150,
    },
    workDate: '2025-09-26',
    workTime: {
      start: '10:00',
      end: '19:00',
    },
    description: '顧客対応、問い合わせ対応',
    requirements: ['電話対応経験', '丁寧な言葉遣い'],
    dresscode: '私服OK',
    imageUrl: 'https://images.unsplash.com/photo-1553775282-20af80779df7?w=400',
    shopRating: 'cloudy',
  },
];

export const getJobsByCategory = (category: JobCategory): Job[] => {
  return MOCK_JOBS.filter(job => job.category === category);
};

export const getJobsByDate = (date: string): Job[] => {
  return MOCK_JOBS.filter(job => job.workDate === date);
};

export const getJobById = (id: string): Job | undefined => {
  return MOCK_JOBS.find(job => job.id === id);
};

