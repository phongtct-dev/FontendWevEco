import apiClient from '@/api/apiClient';
import type { ApiResponse, BaseQueryParams } from '@/types/api';
import type { 
  CheckoutPayload, 
  CheckoutResponse, 
  Order, 
  OrderResponse, 
  VoucherCheckResponse 
} from '@/types/order';
import { cleanParams } from '@/utils/api-helper';

export interface OrderListContainer {
  results: number;
  total: number;
  orders: Order[];
  pagination: {
    totalItems: number;
    totalPages: number;
    currentPage: number;
    limit: number;
  };
}


export const orderService = {
  checkVoucher: async (code: string): Promise<VoucherCheckResponse['data']> => {
    const { data } = await apiClient.post<VoucherCheckResponse>('/voucher/check', { code });
    return data.data; 
  },

  checkout: async (payload: CheckoutPayload): Promise<CheckoutResponse['data']> => {
    const { data } = await apiClient.post<CheckoutResponse>('/order/checkout', payload);
    return data.data;
  },

// Hàm lấy toàn bộ đơn hàng (Cho Admin)
  getAllOrders: async (params: BaseQueryParams): Promise<OrderListContainer> => {
    const sanitizedParams = cleanParams(params);
    const { data } = await apiClient.get<ApiResponse<{ results: number; total: number; orders: Order[] }>>(
      '/order/admin/all',
      { params: sanitizedParams }
    );

    const payload = data.data;
    const limit = Number(params.limit) || 10;
    
    return {
      results: payload.results,
      total: payload.total,
      orders: payload.orders,
      pagination: {
        totalItems: payload.total,
        limit: limit,
        currentPage: Number(params.page) || 1,
        totalPages: Math.ceil(payload.total / limit) || 1
      }
    };
  },

// Hàm lấy đơn hàng của User đang đăng nhập
  getUserOrders: async (params?: BaseQueryParams): Promise<OrderListContainer> => {
    // FIX: Nếu không có params hoặc bị React Query truyền Object tự động, ta khởi tạo {}
    const sanitizedParams = (params && typeof params === 'object' && !('queryKey' in params)) 
      ? cleanParams(params) 
      : {};
    
    const { data } = await apiClient.get<OrderResponse>('/order/my-orders', { 
      params: sanitizedParams 
    });
    
    const payload = data.data;

    return {
      results: payload.results || 0,
      total: payload.total || 0,
      orders: payload.orders || [],
      pagination: {
        totalItems: payload.total || 0,
        totalPages: 1, // Bạn có thể tính toán nếu Backend trả về metadata phân trang
        currentPage: Number(sanitizedParams.page) || 1,
        limit: Number(sanitizedParams.limit) || 10
      }
    };
  },

  getOrderDetails: async (id: string): Promise<Order> => {
    const { data } = await apiClient.get<ApiResponse<Order>>(`/order/${id}`);
    return data.data;
  },

  updateStatus: async (id: string, payload: { status: string; note?: string }): Promise<Order> => {
    const { data } = await apiClient.patch<ApiResponse<Order>>(`/order/update-status/${id}`, payload);
    return data.data;
  }
};