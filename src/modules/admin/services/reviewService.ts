import apiClient from '@/api/apiClient';
import type { ApiResponse, BaseQueryParams } from '@/types/api';
import type { Review, ReviewListContainer, CreateReviewPayload } from '@/types/review';
import { cleanParams } from '@/utils/api-helper';

// 1. Tạo Interface bóc tách payload từ Backend, KHÔNG dùng `any`
interface ReviewPayload {
  total?: number;
  results?: number;
  data: Review[];
}

export const reviewService = {
  // Lấy toàn bộ Review (Admin)
  getAllReviews: async (params: BaseQueryParams): Promise<ReviewListContainer> => {
    const sanitizedParams = cleanParams(params);
    
    // Gọi API với Type an toàn
    const { data } = await apiClient.get<ApiResponse<ReviewPayload>>('/review/admin/all', {
      params: sanitizedParams,
    });

    const payload = data.data; 
    const reviews = payload.data || []; 
    const limit = Number(params.limit) || 10;
    const currentPage = Number(params.page) || 1;

    // Lấy biến total từ Backend để chia trang
    const totalItems = payload.total || payload.results || reviews.length;

    return {
      data: reviews,
      pagination: {
        totalItems, 
        limit,
        currentPage,
        totalPages: Math.ceil(totalItems / limit) || 1,
      },
    };
  },

  // Ẩn/Hiện Review
  toggleReviewStatus: async (id: string): Promise<Review> => {
    const { data } = await apiClient.patch<ApiResponse<Review>>(`/review/toggle/${id}`);
    return data.data;
  },

  // Lấy review của 1 sản phẩm
  getProductReviews: async (productId: string, params?: BaseQueryParams): Promise<Review[]> => {
    const { data } = await apiClient.get<ApiResponse<ReviewPayload>>(`/review/product/${productId}`, { params });
    // Trả về mảng data
    return data.data.data || []; 
  },

  // Khách hàng viết review mới
  createReview: async (payload: CreateReviewPayload): Promise<Review> => {
    const { data } = await apiClient.post<ApiResponse<Review>>("/review", payload);
    return data.data;
  }
};