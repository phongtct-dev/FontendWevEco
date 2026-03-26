import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { reviewService } from "../services/reviewService";
import type { Review, CreateReviewPayload } from "@/types/review";
import type { ApiError } from "@/types/api";
import type { AxiosError } from "axios";
import toast from "react-hot-toast";

/**
 * Hook: Lấy danh sách review của sản phẩm
 * @param productId - ID sản phẩm cần lấy review
 */
export const useReviews = (productId: string) => {
  return useQuery<Review[], AxiosError<ApiError>>({
    queryKey: ["reviews", productId],
    queryFn: () => reviewService.getProductReviews(productId),
    enabled: !!productId, // Chỉ chạy khi có ID
  });
};

/**
 * Hook: Tạo review mới
 * Tuân thủ DRY: Lấy productId từ variables để invalidate cache chính xác
 */
export const useCreateReview = () => {
  const queryClient = useQueryClient();

  return useMutation<Review, AxiosError<ApiError>, CreateReviewPayload>({
    mutationFn: (payload) => reviewService.createReview(payload),
    onSuccess: (_data, variables) => {
      toast.success("Cảm ơn bạn đã đánh giá sản phẩm!");

      // Tự động đồng bộ hóa dữ liệu mà không cần F5
      // 1. Cập nhật danh sách comment của sản phẩm đó
      queryClient.invalidateQueries({ 
        queryKey: ["reviews", variables.productId] 
      });

      // 2. Cập nhật thông tin sản phẩm (số sao trung bình, số lượng đánh giá)
      queryClient.invalidateQueries({ 
        queryKey: ["product", variables.productId] 
      });
    },
    onError: (error) => {
      const errorMessage = error.response?.data?.message || "Đánh giá thất bại";
      toast.error(errorMessage);
    },
  });
};