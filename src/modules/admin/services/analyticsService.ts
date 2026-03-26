import apiClient from '@/api/apiClient';
import type { ApiResponse } from '@/types/api';
import type { 
  RevenueStatsResponse, 
  InventoryStatsResponse, 
  ProductPerformStatsResponse 
} from '@/types/analytics';

export const analyticsService = {
  getRevenueStats: async (query: { year?: number; startDate?: string; endDate?: string }) => {
    const { data } = await apiClient.get<ApiResponse<RevenueStatsResponse>>('/admin/revenue-stats', { params: query });
    return data.data;
  },

  getInventoryStats: async () => {
    const { data } = await apiClient.get<ApiResponse<InventoryStatsResponse>>('/admin/inventory-stats');
    return data.data;
  },

  getProductPerformance: async (limit: number = 10) => {
    const { data } = await apiClient.get<ApiResponse<ProductPerformStatsResponse>>('/admin/product-performance', { 
      params: { limit } 
    });
    return data.data;
  }
};