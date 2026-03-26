import apiClient from "@/api/apiClient";
import type { User } from "@/types/auth";

export const profileService = {
  getProfile: async (): Promise<User> => {
    // Khớp với GET /api/profile/profile trong profileRouter.js
    const { data } = await apiClient.get('/profile/profile');
    return data.data; 
  },

  updateProfile: async (formData: FormData): Promise<User> => {
    // FIX TẠI ĐÂY: Thêm /update-profile để khớp với Backend
    const { data } = await apiClient.patch('/profile/update-profile', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return data.data;
  }
};