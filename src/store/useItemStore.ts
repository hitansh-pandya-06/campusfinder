import { create } from 'zustand';
import { LostFoundItem, ItemCategory, ItemStatus, SortOption, UserProfile, ActiveTab, FilterState } from '../types/item';
import { storageService } from '../services/storage';
import { INITIAL_USER_PROFILE } from '../services/seedData';
import confetti from 'canvas-confetti';

interface ToastState {
  message: string;
  type: 'success' | 'info' | 'error';
  visible: boolean;
}

interface ItemStoreState {
  items: LostFoundItem[];
  selectedItem: LostFoundItem | null;
  activeTab: ActiveTab;
  isLoading: boolean;
  userProfile: UserProfile;
  toast: ToastState;
  
  // Filters
  filters: FilterState;

  // Actions
  loadData: () => Promise<void>;
  addItem: (itemData: Omit<LostFoundItem, 'id' | 'viewsCount' | 'isUserReported'>) => Promise<void>;
  updateItem: (item: LostFoundItem) => Promise<void>;
  markAsClaimed: (id: string, claimNote: string) => Promise<void>;
  deleteItem: (id: string) => Promise<void>;
  toggleBookmark: (id: string) => Promise<void>;
  incrementViews: (id: string) => void;
  setSelectedItem: (item: LostFoundItem | null) => void;
  setActiveTab: (tab: ActiveTab) => void;
  
  // Filter Actions
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: ItemCategory | 'All') => void;
  setSelectedStatus: (status: ItemStatus | 'All') => void;
  setSortBy: (sortBy: SortOption) => void;
  setOnlyBookmarked: (val: boolean) => void;
  resetFilters: () => void;
  
  // Profile Actions
  updateProfile: (profile: Partial<UserProfile>) => Promise<void>;
  resetToDefaults: () => Promise<void>;
  
  // Toast
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;
  hideToast: () => void;
}

export const useItemStore = create<ItemStoreState>((set, get) => ({
  items: [],
  selectedItem: null,
  activeTab: 'home',
  isLoading: true,
  userProfile: INITIAL_USER_PROFILE,
  toast: { message: '', type: 'success', visible: false },

  filters: {
    searchQuery: '',
    selectedCategory: 'All',
    selectedStatus: 'All',
    sortBy: 'newest',
    onlyBookmarked: false,
  },

  // Load from local storage
  loadData: async () => {
    set({ isLoading: true });
    const items = await storageService.getItems();
    const profile = await storageService.getProfile();
    set({ items, userProfile: profile, isLoading: false });
  },

  // Add new report
  addItem: async (itemData) => {
    const newItem: LostFoundItem = {
      ...itemData,
      id: `item-${Date.now()}`,
      isUserReported: true,
      isBookmarked: false,
      viewsCount: 1,
    };

    const updated = await storageService.addItem(newItem);
    set({ items: updated, selectedItem: newItem });

    // Trigger celebratory confetti
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#4F46E5', '#10B981', '#F59E0B', '#EC4899'],
    });

    get().showToast(
      itemData.status === 'lost' 
        ? '📢 Lost item report posted to campus feed!' 
        : '🎉 Found item report published!', 
      'success'
    );
  },

  // Update item
  updateItem: async (item) => {
    const updated = await storageService.updateItem(item);
    set({ items: updated, selectedItem: item });
  },

  // Mark as Claimed / Resolved
  markAsClaimed: async (id, claimNote) => {
    const current = get().items;
    const target = current.find(item => item.id === id);
    if (!target) return;

    const updatedItem: LostFoundItem = {
      ...target,
      status: 'claimed',
      claimedAt: new Date().toISOString(),
      claimedBy: get().userProfile.name,
      claimNote: claimNote || 'Resolved and returned to owner.',
    };

    const updated = await storageService.updateItem(updatedItem);
    set({ 
      items: updated, 
      selectedItem: get().selectedItem?.id === id ? updatedItem : get().selectedItem 
    });

    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#10B981', '#34D399', '#6EE7B7'],
    });

    get().showToast('✅ Item successfully marked as Claimed & Resolved!', 'success');
  },

  // Delete item
  deleteItem: async (id) => {
    const updated = await storageService.deleteItem(id);
    set({ 
      items: updated, 
      selectedItem: get().selectedItem?.id === id ? null : get().selectedItem 
    });
    get().showToast('Item deleted from reports', 'info');
  },

  // Toggle bookmark
  toggleBookmark: async (id) => {
    const target = get().items.find(i => i.id === id);
    const wasBookmarked = target?.isBookmarked;
    const updated = await storageService.toggleBookmark(id);
    set({ 
      items: updated, 
      selectedItem: get().selectedItem?.id === id 
        ? { ...get().selectedItem, isBookmarked: !wasBookmarked } 
        : get().selectedItem 
    });

    get().showToast(
      wasBookmarked ? 'Removed from saved items' : '⭐ Saved to bookmarks', 
      'info'
    );
  },

  // Increment views counter
  incrementViews: (id) => {
    const current = get().items;
    const updated = current.map(item => {
      if (item.id === id) {
        return { ...item, viewsCount: (item.viewsCount || 0) + 1 };
      }
      return item;
    });
    set({ items: updated });
    storageService.saveItems(updated);
  },

  setSelectedItem: (item) => {
    set({ selectedItem: item });
    if (item) {
      get().incrementViews(item.id);
    }
  },

  setActiveTab: (tab) => set({ activeTab: tab }),

  // Filter setters
  setSearchQuery: (searchQuery) => 
    set((state) => ({ filters: { ...state.filters, searchQuery } })),

  setSelectedCategory: (selectedCategory) => 
    set((state) => ({ filters: { ...state.filters, selectedCategory } })),

  setSelectedStatus: (selectedStatus) => 
    set((state) => ({ filters: { ...state.filters, selectedStatus } })),

  setSortBy: (sortBy) => 
    set((state) => ({ filters: { ...state.filters, sortBy } })),

  setOnlyBookmarked: (onlyBookmarked) => 
    set((state) => ({ filters: { ...state.filters, onlyBookmarked } })),

  resetFilters: () => 
    set((state) => ({
      filters: {
        searchQuery: '',
        selectedCategory: 'All',
        selectedStatus: 'All',
        sortBy: 'newest',
        onlyBookmarked: false,
      }
    })),

  // Profile
  updateProfile: async (updates) => {
    const updated = { ...get().userProfile, ...updates };
    await storageService.saveProfile(updated);
    set({ userProfile: updated });
    get().showToast('Profile updated successfully', 'success');
  },

  resetToDefaults: async () => {
    const { items, profile } = await storageService.resetToSeedData();
    set({ items, userProfile: profile, selectedItem: null });
    get().showToast('Reset to campus sample data', 'info');
  },

  // Toast
  showToast: (message, type = 'success') => {
    set({ toast: { message, type, visible: true } });
    setTimeout(() => {
      set((state) => ({ toast: { ...state.toast, visible: false } }));
    }, 3200);
  },

  hideToast: () => set((state) => ({ toast: { ...state.toast, visible: false } })),
}));
