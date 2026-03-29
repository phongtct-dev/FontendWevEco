import { useCart } from "@/modules/cart/hooks/useCart";
import { useAuthStore } from "@/store/useAuthStore";
import type { ApiError, SignInCredentials, AuthResponse } from "@/types/auth"; // Thêm AuthResponse
import { useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { useNavigate, useLocation } from "react-router-dom"; // Thêm useLocation để redirect chuẩn
import { authService } from "../services/authService";
import toast from "react-hot-toast";
import { getErrorMessage } from "@/utils/error-helper";

export const useSignIn = () => {
  const navigate = useNavigate();
  const location = useLocation();
  // Đổi setUser thành setAuth để khớp với interface AuthState trong Store
  const setAuth = useAuthStore((state) => state.setAuth);
  const { mergeCart } = useCart();

  // Lấy đường dẫn trang trước đó (nếu có) để quay lại sau khi login
  const from = location.state?.from?.pathname || '/';

  return useMutation<AuthResponse, AxiosError<ApiError>, SignInCredentials>({
    mutationFn: (credentials: SignInCredentials) => authService.signIn(credentials),
    onSuccess: async (data) => {
      // Gọi setAuth với 2 tham số: user và accessToken (từ API trả về)
      if (data.user) {
        setAuth(data.user, data.accessToken); 

        
        toast.success('Đăng nhập thành công!');
         // Đồng bộ giỏ hàng (Merge local cart vào DB cart)
        await mergeCart();
       

        
        // Chuyển về trang trước đó hoặc Home
        navigate(from, { replace: true });
      }
    },
    onError: (error: AxiosError<ApiError>) => {
      toast.error(getErrorMessage(error) || 'Đăng nhập thất bại');
    }
  });
};