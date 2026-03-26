// src/modules/admin/services/adminService.ts
import apiClient from '@/api/apiClient';
import type { ApiResponse, BaseQueryParams } from '@/types/api';
import type { 
  EmployeeListContainer, 
  CreateEmployeePayload, 
  Employee,
  RevenueStats,
  InventoryStats 
} from '@/types/admin';
import { cleanParams } from '@/utils/api-helper';

export const adminService = {
  getRevenueStats: async (): Promise<RevenueStats> => {
    const { data } = await apiClient.get<ApiResponse<RevenueStats>>('/admin/revenue-stats');
    return data.data;
  },

  getInventoryStats: async (): Promise<InventoryStats> => {
    const { data } = await apiClient.get<ApiResponse<InventoryStats>>('/admin/inventory-stats');
    return data.data;
  },

  createEmployee: async (payload: CreateEmployeePayload): Promise<Employee> => {
    const { data } = await apiClient.post<ApiResponse<Employee>>('/admin/employees', payload);
    return data.data;
  },

  // Đổi tên thống nhất là toggleStatus để các module khác gọi dễ dàng
  toggleStatus: async (id: string): Promise<{ message: string }> => {
    const { data } = await apiClient.patch<ApiResponse<{ message: string }>>(`/admin/togglestatus/${id}`);
    return data.data;
  },

  getEmployees: async (params: BaseQueryParams): Promise<EmployeeListContainer> => {
    const sanitizedParams = cleanParams(params);
    const { data } = await apiClient.get<ApiResponse<EmployeeListContainer>>('/admin/users', { 
      params: sanitizedParams 
    });
    // Lưu ý: data ở đây là ApiResponse, data.data là EmployeeListContainer
    return data.data;
  },
};