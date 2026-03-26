// src/modules/admin/services/adminService.ts
import apiClient from '@/api/apiClient';
import type { ApiResponse, BaseQueryParams } from '@/types/api';
import type { 
  EmployeeListContainer, 
  CreateEmployeePayload, 
  Employee,
  RevenueStats,
  InventoryStats, 
  Customer,
  CustomerListContainer
} from '@/types/admin';
import { cleanParams } from '@/utils/api-helper';



// 1. Interface cho dữ liệu thô trả về từ Backend (Danh sách khách hàng)
interface RawCustomerResponse {
  result: number; 
  data: Customer[];
}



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

  
  // --- Quản lý khách hàng ---
  getCustomers: async (params: BaseQueryParams): Promise<CustomerListContainer> => {
    const sanitizedParams = cleanParams(params);
    
    // Sử dụng RawCustomerResponse thay cho any
    const { data } = await apiClient.get<ApiResponse<RawCustomerResponse>>('/admin/users', { 
      params: { ...sanitizedParams, role: params.role || 'user' } 
    });

    const payload = data.data;
    const limit = Number(params.limit) || 10;
    const currentPage = Number(params.page) || 1;

    // Giả lập phân trang dựa trên field 'result' của Backend
    const totalItems = payload.result || 0; 

    return {
      data: payload.data,
      pagination: {
        totalItems: totalItems,
        limit: limit,
        currentPage: currentPage,
        totalPages: Math.ceil(totalItems / limit) || 1
      }
    };
  },

  // --- Khóa/Mở tài khoản ---

};