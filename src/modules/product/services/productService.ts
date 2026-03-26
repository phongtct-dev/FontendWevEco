import apiClient from '@/api/apiClient';
import {  API_ENDPOINTS } from '@/constants/endpoints';
import type { Product, ProductListResponse, ProductQueryParams } from '@/types/product';

export const productService = {
  // Lấy danh sách sản phẩm (Hỗ trợ Search, Filter, Pagination)
  getProducts: async (params: ProductQueryParams): Promise<ProductListResponse> => {
    const { data } = await apiClient.get<ProductListResponse>(API_ENDPOINTS.PRODUCT || '/product', { 
      params 
    });
    return data;
  },

  // Lấy chi tiết 1 sản phẩm
  getProductById: async (id: string): Promise<Product> => {
    const { data } = await apiClient.get<{ success: boolean; data: Product }>(`/product/${id}`);
    return data.data;
  }
};