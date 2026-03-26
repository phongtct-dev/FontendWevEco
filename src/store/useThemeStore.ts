import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { PaletteMode } from '@mui/material';

interface ThemeState {
  mode: PaletteMode;
  toggleTheme: () => void;
  setMode: (mode: PaletteMode) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      mode: 'light', // Giá trị mặc định
      
      // Chuyển đổi qua lại giữa light và dark
      toggleTheme: () =>
        set((state) => ({ 
          mode: state.mode === 'light' ? 'dark' : 'light' 
        })),

      // Set trực tiếp một mode cụ thể (nếu cần)
      setMode: (mode) => set({ mode }),
    }),
    {
      name: 'theme-storage', // Key lưu trong LocalStorage
      storage: createJSONStorage(() => localStorage),
    }
  )
);