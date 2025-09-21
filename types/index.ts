export interface Job {
  id: string;
  title: string;
  shopName: string;
  category: JobCategory;
  location: {
    address: string;
    station: string;
    walkingMinutes: number;
    distance: number;
  };
  salary: {
    base: number;
    bonus?: number;
  };
  workDate: string;
  workTime: {
    start: string;
    end: string;
  };
  description: string;
  requirements: string[];
  dresscode: string;
  imageUrl: string;
  shopRating: ShopRating;
  isUrgent?: boolean;
}

export type JobCategory = 
  | 'restaurant' 
  | 'office' 
  | 'retail' 
  | 'warehouse' 
  | 'event' 
  | 'callcenter';

export type ShopRating = 'sunny' | 'cloudy' | 'rainy';

export interface JobApplication {
  id: string;
  jobId: string;
  userId: string;
  appliedAt: string;
  status: 'pending' | 'accepted' | 'rejected' | 'completed';
}

export interface WorkCompletion {
  id: string;
  jobId: string;
  userId: string;
  completedAt: string;
  paymentAmount: number;
  paymentStatus: 'pending' | 'paid';
}

export interface ShopReview {
  id: string;
  jobId: string;
  userId: string;
  rating: ShopRating;
  comment?: string;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
}

