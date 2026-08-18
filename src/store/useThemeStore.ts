import { create } from 'zustand';
import { storageService } from '../services/storage';

interface ThemeState {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  setTheme: (theme: 'dark' | 'light') => void;
}

export const useThemeStore = create<ThemeState>((set, get) => ({
  theme: storageService.getTheme(),
  
  toggleTheme: () => {
    const nextTheme = get().theme === 'dark' ? 'light' : 'dark';
    storageService.setTheme(nextTheme);
    set({ theme: nextTheme });
    document.documentElement.setAttribute('data-theme', nextTheme);
  },

  setTheme: (theme) => {
    storageService.setTheme(theme);
    set({ theme });
    document.documentElement.setAttribute('data-theme', theme);
  },
}));
