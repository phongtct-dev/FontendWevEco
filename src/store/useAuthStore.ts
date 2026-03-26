import { create } from 'zustand';
import type { User } from '@/types/auth';

interface AuthState {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isInitialLoading: boolean;
  // Đổi tên thành setAuth và thêm tham số token để khớp với SignInPage
  setAuth: (user: User | null, token?: string) => void; 
  setIsInitialLoading: (loading: boolean) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,
  isAuthenticated: false,
  isInitialLoading: true,

  setAuth: (user, token) => set({ 
    user, 
    accessToken: token || null,
    isAuthenticated: !!user,
    isInitialLoading: false 
  }),

  setIsInitialLoading: (loading) => set({ isInitialLoading: loading }),

  logout: () => set({ user: null,accessToken: null,  isAuthenticated: false, isInitialLoading: false }),
}));