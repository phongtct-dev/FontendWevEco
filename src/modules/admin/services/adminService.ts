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

// 1. Khai báo Interface mô tả chính xác Payload của Backend
interface UserListPayload<T> {
  total?: number;
  result?: number;
  results?: number;
  data: T[];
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

  toggleStatus: async (id: string): Promise<{ message: string }> => {
    const { data } = await apiClient.patch<ApiResponse<{ message: string }>>(`/admin/togglestatus/${id}`);
    return data.data;
  },

  // --- Quản lý Nhân viên (Staff/Shipper) ---
  getEmployees: async (params: BaseQueryParams): Promise<EmployeeListContainer> => {
    const sanitizedParams = cleanParams(params);
    
    // Sử dụng UserListPayload<Employee> thay vì any
    const { data } = await apiClient.get<ApiResponse<UserListPayload<Employee>>>('/admin/users', { 
      params: { ...sanitizedParams, role: params.role || 'staff' } 
    });

    const payload = data.data;
    const limit = Number(params.limit) || 10;
    const currentPage = Number(params.page) || 1;
    const totalItems = payload.total || payload.result || payload.results || payload.data?.length || 0;

    return {
      results: payload.result || payload.results || 0,
      data: payload.data || [], 
      pagination: {
        totalItems,
        limit,
        currentPage,
        totalPages: Math.ceil(totalItems / limit) || 1
      }
    } as unknown as EmployeeListContainer; // Ép kiểu an toàn về Container
  },

  // --- Quản lý khách hàng ---
  getCustomers: async (params: BaseQueryParams): Promise<CustomerListContainer> => {
    const sanitizedParams = cleanParams(params);
    
    // Sử dụng UserListPayload<Customer> thay vì any
    const { data } = await apiClient.get<ApiResponse<UserListPayload<Customer>>>('/admin/users', { 
      params: { ...sanitizedParams, role: params.role || 'user' } 
    });

    const payload = data.data;
    const limit = Number(params.limit) || 10;
    const currentPage = Number(params.page) || 1;

    const totalItems = payload.total || payload.result || payload.results || payload.data?.length || 0; 

    return {
      data: payload.data || [], 
      pagination: {
        totalItems: totalItems,
        limit: limit,
        currentPage: currentPage,
        totalPages: Math.ceil(totalItems / limit) || 1
      }
    };
  },
};