import { AxiosError } from 'axios';
import type { ApiError } from '@/types/api';

/**
 * Hàm bóc tách lỗi an toàn từ mọi Request
 * Đảm bảo không bao giờ bị crash vì undefined property
 */
export const getErrorMessage = (error: unknown): string => {
  if (error instanceof AxiosError) {
    // Ép kiểu an toàn cho AxiosError
    const axiosError = error as AxiosError<ApiError>;
    return axiosError.response?.data?.message || axiosError.message || 'Lỗi kết nối đến máy chủ';
  }
  
  if (error instanceof Error) {
    return error.message;
  }
  
  return 'Đã có lỗi không xác định xảy ra';
};