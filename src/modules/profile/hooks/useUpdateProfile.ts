import { useMutation, useQueryClient } from "@tanstack/react-query";
import { profileService } from "../services/profileService";
import { useAuthStore } from "@/store/useAuthStore";
import toast from "react-hot-toast";
import type { AxiosError } from "axios";
import type { ApiError } from "@/types/auth"; // Đảm bảo interface này có trường message

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();
  const setAuth = useAuthStore((state) => state.setAuth);

  return useMutation({
   mutationFn: (formData: FormData) => profileService.updateProfile(formData), // Nhận FormData
    onSuccess: (updatedUser) => {
      setAuth(updatedUser); 
      queryClient.setQueryData(['profile'], updatedUser);
      toast.success("Cập nhật hồ sơ thành công!");
    },
    onError: (error: AxiosError<ApiError>) => {
      // FIX LỖI: Truy cập message an toàn từ AxiosError
      const message = error.response?.data?.message || "Cập nhật thất bại";
      toast.error(message);
    }
  });
};