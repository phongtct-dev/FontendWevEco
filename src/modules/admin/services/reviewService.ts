import apiClient from '@/api/apiClient';
import type { ApiResponse, BaseQueryParams } from '@/types/api';
import type { Review, ReviewListContainer } from '@/types/review';
import { cleanParams } from '@/utils/api-helper';

export const reviewService = {
  // 1. Lấy toàn bộ Review (Admin)
  getAllReviews: async (params: BaseQueryParams): Promise<ReviewListContainer> => {
    const sanitizedParams = cleanParams(params);
    
    // Lưu ý: Backend trả về ApiResponse<Review[]>
    const { data } = await apiClient.get<ApiResponse<Review[]>>('/review/admin/all', {
      params: sanitizedParams,
    });

    const reviews = data.data; // Đây là mảng []
    const limit = Number(params.limit) || 10;
    const currentPage = Number(params.page) || 1;

    return {
      data: reviews,
      pagination: {
        // Vì Backend của bạn hiện tại chưa trả về trường 'total', 
        // chúng ta tạm lấy reviews.length làm totalItems để hiện trang 1.
        totalItems: reviews.length, 
        limit,
        currentPage,
        totalPages: Math.ceil(reviews.length / limit) || 1,
      },
    };
  },

  // 2. Ẩn/Hiện Review
  toggleReviewStatus: async (id: string): Promise<Review> => {
    const { data } = await apiClient.patch<ApiResponse<Review>>(`/review/toggle/${id}`);
    return data.data;
  },
};