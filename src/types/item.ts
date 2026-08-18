export type ItemStatus = 'lost' | 'found' | 'claimed';

export type ItemCategory = 
  | 'Electronics'
  | 'Documents'
  | 'Accessories'
  | 'Books'
  | 'Other';

export interface ItemContact {
  name: string;
  email: string;
  phone: string;
  whatsapp?: string;
  department?: string;
  rollNumber?: string;
}

export interface LostFoundItem {
  id: string;
  title: string;
  description: string;
  category: ItemCategory;
  status: ItemStatus;
  location: string;
  building?: string;
  room?: string;
  date: string; // ISO date string or YYYY-MM-DD
  imageUrl: string;
  contact: ItemContact;
  isUserReported?: boolean;
  isBookmarked?: boolean;
  claimedAt?: string;
  claimedBy?: string;
  claimNote?: string;
  viewsCount?: number;
  reward?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  studentId: string;
  department: string;
  avatarUrl: string;
  joinedDate: string;
}

export type SortOption = 'newest' | 'oldest' | 'views';

export interface FilterState {
  searchQuery: string;
  selectedCategory: ItemCategory | 'All';
  selectedStatus: ItemStatus | 'All';
  sortBy: SortOption;
  onlyBookmarked: boolean;
}

export type ActiveTab = 'home' | 'report' | 'my-reports' | 'profile';
