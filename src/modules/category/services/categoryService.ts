import apiClient from "@/api/apiClient";
import { API_ENDPOINTS } from "@/constants/endpoints";
import { cleanParams } from "@/utils/api-helper";
import type { ApiResponse, BaseQueryParams } from "@/types/api";
import type { Category, CategoryData } from "@/types/category";

export const categoryService = {
  // Nhận BaseQueryParams để linh hoạt (chấp nhận page, limit, keyword...)
  getAll: async (params: BaseQueryParams): Promise<CategoryData> => {
    // Làm sạch params trước khi gửi (loại bỏ chuỗi rỗng, undefined)
    const sanitizedParams = cleanParams(params);
    
    const { data } = await apiClient.get<ApiResponse<CategoryData>>(
      API_ENDPOINTS.CATEGORY.BASE,
      { params: sanitizedParams }
    );
    return data.data; 
  },

  create: async (formData: FormData): Promise<Category> => {
    const { data } = await apiClient.post<ApiResponse<Category>>(
      API_ENDPOINTS.CATEGORY.BASE,
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    );
    return data.data;
  },

  update: async (id: string, formData: FormData): Promise<Category> => {
    const { data } = await apiClient.patch<ApiResponse<Category>>(
      API_ENDPOINTS.CATEGORY.GET_ONE(id),
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    );
    return data.data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(API_ENDPOINTS.CATEGORY.GET_ONE(id));
  }
};