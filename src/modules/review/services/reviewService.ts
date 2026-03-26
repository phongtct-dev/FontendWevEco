// src/modules/review/services/reviewService.ts
import apiClient from "@/api/apiClient";
import type { Review, CreateReviewPayload } from "@/types/review";

// Định nghĩa params thay vì dùng any
interface ReviewQueryParams {
  page?: number;
  limit?: number;
  sort?: string;
}

export const reviewService = {
  getProductReviews: async (productId: string, params?: ReviewQueryParams): Promise<Review[]> => {
    // Backend trả về: { success: true, data: Review[] }
    const { data } = await apiClient.get(`/review/product/${productId}`, { params });
    return data.data; 
  },

  createReview: async (payload: CreateReviewPayload): Promise<Review> => {
    const { data } = await apiClient.post("/review", payload);
    return data.data;
  }
};