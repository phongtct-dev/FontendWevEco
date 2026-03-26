import apiClient from '@/api/apiClient';
import type { ApiResponse, BaseQueryParams, Pagination } from '@/types/api';
import type { Product } from '@/types/product';
import type { PromotionPayload, ProductPromotionContainer } from '@/types/product';
import { cleanParams } from '@/utils/api-helper';

interface RawPromotionResponse {
  results: number;
  data: Product[];
}

// Định nghĩa cấu trúc thô từ API /product
interface RawAvailableProductResponse {
  products: Product[];
  results: number;
  pagination: Pagination;
}

export const promotionService = {
  // 1. Lấy danh sách sản phẩm đang có cấu hình Sale
  getAllPromotions: async (params: BaseQueryParams): Promise<ProductPromotionContainer> => {
    const sanitizedParams = cleanParams(params);
    const { data } = await apiClient.get<ApiResponse<RawPromotionResponse>>('/promotions/all', {
      params: sanitizedParams,
    });

    const payload = data.data;
    const limit = Number(params.limit) || 10;
    const currentPage = Number(params.page) || 1;

    return {
      data: payload.data,
      pagination: {
        totalItems: payload.results,
        limit,
        currentPage,
        totalPages: Math.ceil(payload.results / limit) || 1,
      },
    };
  },

  // 2. Thiết lập hoặc cập nhật khuyến mãi
  setPromotion: async (id: string, payload: PromotionPayload): Promise<Product> => {
    const { data } = await apiClient.patch<ApiResponse<Product>>(`/promotions/${id}/setpromotion`, payload);
    return data.data;
  },

  // 3. Kết thúc khuyến mãi sớm
  stopPromotion: async (id: string): Promise<Product> => {
    const { data } = await apiClient.delete<ApiResponse<Product>>(`/promotions/${id}/stoppromotion`);
    return data.data;
  },

  // 4. Lấy tất cả sản phẩm để chuẩn bị set Sale (FIX LỖI ANY TẠI ĐÂY)
  getAvailableProducts: async (params: BaseQueryParams): Promise<ProductPromotionContainer> => {
    const sanitizedParams = cleanParams(params);
    const { data } = await apiClient.get<ApiResponse<RawAvailableProductResponse>>('/product', {
      params: sanitizedParams,
    });

    // payload lúc này là RawAvailableProductResponse
    const payload = data.data; 

    return {
      // Bóc tách trường 'products' theo đúng JSON backend trả về
      data: payload.products || [], 
      pagination: {
        totalItems: payload.pagination?.totalItems || payload.results || 0,
        limit: payload.pagination?.limit || 10,
        currentPage: payload.pagination?.currentPage || 1,
        totalPages: payload.pagination?.totalPages || 1,
      },
    };
  },
};