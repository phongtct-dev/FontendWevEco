// src/modules/product/services/productService.ts
import apiClient from '@/api/apiClient';
import type { ProductQueryParams } from '@/modules/product/hooks/useProductQuery';
import type { ApiResponse } from '@/types/api';
import type { AdminProductResponse, Product } from '@/types/product';


export const productService = {
  // Fix lỗi any: dùng ProductQueryParams
  getAdminProducts: async (params: ProductQueryParams): Promise<AdminProductResponse> => {
    const { data } = await apiClient.get<ApiResponse<AdminProductResponse>>('/product', { params });
    return data.data; 
  },

  create: async (formData: FormData): Promise<Product> => {
    const { data } = await apiClient.post<ApiResponse<Product>>('/product', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data.data;
  },

  update: async (id: string, formData: FormData): Promise<Product> => {
    const { data } = await apiClient.patch<ApiResponse<Product>>(`/product/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data.data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete<ApiResponse<null>>(`/product/${id}`);
  }
};