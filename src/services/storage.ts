import { LostFoundItem, UserProfile } from '../types/item';
import { INITIAL_CAMPUS_ITEMS, INITIAL_USER_PROFILE } from './seedData';

const STORAGE_KEYS = {
  ITEMS: '@campus_find_items_v1',
  PROFILE: '@campus_find_profile_v1',
  BOOKMARKS: '@campus_find_bookmarks_v1',
  THEME: '@campus_find_theme_v1',
};

// AsyncStorage-like interface for cross-platform local persistence
export const storageService = {
  // Load all items (or initialize with seed data if first launch)
  async getItems(): Promise<LostFoundItem[]> {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.ITEMS);
      if (!data) {
        // First launch: initialize with realistic seed data
        await this.saveItems(INITIAL_CAMPUS_ITEMS);
        return INITIAL_CAMPUS_ITEMS;
      }
      return JSON.parse(data);
    } catch (err) {
      console.error('Error reading items from storage:', err);
      return INITIAL_CAMPUS_ITEMS;
    }
  },

  // Save full items list
  async saveItems(items: LostFoundItem[]): Promise<void> {
    try {
      localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(items));
    } catch (err) {
      console.error('Error saving items to storage:', err);
    }
  },

  // Add single new item
  async addItem(item: LostFoundItem): Promise<LostFoundItem[]> {
    const current = await this.getItems();
    const updated = [item, ...current];
    await this.saveItems(updated);
    return updated;
  },

  // Update item status (e.g. Mark as Claimed)
  async updateItem(updatedItem: LostFoundItem): Promise<LostFoundItem[]> {
    const current = await this.getItems();
    const updated = current.map(item => item.id === updatedItem.id ? updatedItem : item);
    await this.saveItems(updated);
    return updated;
  },

  // Delete item
  async deleteItem(id: string): Promise<LostFoundItem[]> {
    const current = await this.getItems();
    const updated = current.filter(item => item.id !== id);
    await this.saveItems(updated);
    return updated;
  },

  // Toggle bookmark state
  async toggleBookmark(id: string): Promise<LostFoundItem[]> {
    const current = await this.getItems();
    const updated = current.map(item => {
      if (item.id === id) {
        return { ...item, isBookmarked: !item.isBookmarked };
      }
      return item;
    });
    await this.saveItems(updated);
    return updated;
  },

  // Load User Profile
  async getProfile(): Promise<UserProfile> {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PROFILE);
      if (!data) {
        await this.saveProfile(INITIAL_USER_PROFILE);
        return INITIAL_USER_PROFILE;
      }
      return JSON.parse(data);
    } catch (err) {
      console.error('Error reading profile from storage:', err);
      return INITIAL_USER_PROFILE;
    }
  },

  // Save User Profile
  async saveProfile(profile: UserProfile): Promise<void> {
    try {
      localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
    } catch (err) {
      console.error('Error saving profile to storage:', err);
    }
  },

  // Reset to default seed data
  async resetToSeedData(): Promise<{ items: LostFoundItem[]; profile: UserProfile }> {
    await this.saveItems(INITIAL_CAMPUS_ITEMS);
    await this.saveProfile(INITIAL_USER_PROFILE);
    return { items: INITIAL_CAMPUS_ITEMS, profile: INITIAL_USER_PROFILE };
  },

  // Theme preference
  getTheme(): 'dark' | 'light' {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME);
    if (saved === 'dark' || saved === 'light') return saved;
    return 'dark'; // Default sleek dark mode
  },

  setTheme(theme: 'dark' | 'light'): void {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  }
};
