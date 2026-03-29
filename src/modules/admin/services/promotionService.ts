import apiClient from '@/api/apiClient';
import type { ApiResponse, BaseQueryParams, Pagination } from '@/types/api';
import type { Product, PromotionPayload, ProductPromotionContainer } from '@/types/product';
import { cleanParams } from '@/utils/api-helper';

// 1. Khai báo Type chuẩn từ API Backend
interface PromotionPayloadResponse {
  total?: number;
  results?: number;
  data: Product[];
}

interface RawAvailableProductResponse {
  products: Product[];
  results: number;
  pagination: Pagination;
  total?: number;
}

export const promotionService = {
  // 1. Lấy danh sách sản phẩm đang có cấu hình Sale
  getAllPromotions: async (params: BaseQueryParams): Promise<ProductPromotionContainer> => {
    const sanitizedParams = cleanParams(params);
    
    const { data } = await apiClient.get<ApiResponse<PromotionPayloadResponse>>('/promotions/all', {
      params: sanitizedParams,
    });

    const payload = data.data; 
    const products = payload.data || [];
    const limit = Number(params.limit) || 10;
    const currentPage = Number(params.page) || 1;

    // Đọc biến total để chia trang
    const totalItems = payload.total || payload.results || products.length;

    return {
      data: products,
      pagination: {
        totalItems,
        limit,
        currentPage,
        totalPages: Math.ceil(totalItems / limit) || 1,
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

  // 4. Lấy tất cả sản phẩm để chuẩn bị set Sale
  getAvailableProducts: async (params: BaseQueryParams): Promise<ProductPromotionContainer> => {
    const sanitizedParams = cleanParams(params);
    const { data } = await apiClient.get<ApiResponse<RawAvailableProductResponse>>('/product', {
      params: sanitizedParams,
    });

    const payload = data.data; 
    const totalItems = payload.pagination?.totalItems || payload.total || payload.results || 0;

    return {
      data: payload.products || [], 
      pagination: {
        totalItems: totalItems,
        limit: payload.pagination?.limit || 10,
        currentPage: payload.pagination?.currentPage || 1,
        totalPages: payload.pagination?.totalPages || Math.ceil(totalItems / (payload.pagination?.limit || 10)) || 1,
      },
    };
  },
};