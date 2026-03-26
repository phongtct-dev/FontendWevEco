// src/modules/profile/hooks/useProfile.ts
import { useQuery } from '@tanstack/react-query';

import { useAuthStore } from '@/store/useAuthStore';
import type { ProfileResponse } from '@/types/auth'; // Đảm bảo đã import đúng
import { authService } from '@/modules/auth/services/authService';


export const useProfile = () => {
  const { setAuth, isAuthenticated } = useAuthStore();

  return useQuery({
    queryKey: ['profile'],
    queryFn: async () => {
      // Ép kiểu kết quả trả về là ProfileResponse
      const response = await authService.getProfile() as unknown as ProfileResponse;
      
      if (response.data) {
        setAuth(response.data);
      }
      return response.data;
    },
    enabled: isAuthenticated, 
    staleTime: 1000 * 60 * 30,
  });
};