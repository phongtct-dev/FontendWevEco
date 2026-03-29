import apiClient from '@/api/apiClient';
import { API_ENDPOINTS } from '@/constants/endpoints';
import type { ApiResponse, BaseQueryParams } from '@/types/api';
import type { Voucher, VoucherListContainer, CreateVoucherPayload } from '@/types/voucher';
import { cleanParams } from '@/utils/api-helper';

// 1. Khai báo đúng cấu trúc JSON lồng nhau của Backend
interface BackendPayload {
  total?: number;   // Tổng số trong DB (Ta sẽ thêm ở Backend)
  results: number;  // Số lượng trang hiện tại
  data: Voucher[];  // Mảng thực sự
}

export const voucherService = {
  getAllVouchers: async (params: BaseQueryParams): Promise<VoucherListContainer> => {
    const sanitizedParams = cleanParams(params);
    
    // Gọi API
    const response = await apiClient.get<ApiResponse<BackendPayload>>(
      API_ENDPOINTS.VOUCHER.ADMIN_ALL, 
      { params: sanitizedParams }
    );

    // 2. Bóc tách chính xác theo JSON bạn gửi
    const payload = response.data.data; // Đây là object { results: 5, data: [...] }
    const vouchers = payload.data || []; // Đây mới là mảng Voucher
    
    const limit = Number(params.limit) || 10;
    const currentPage = Number(params.page) || 1;
    
    // 3. Ưu tiên lấy total (tổng DB). Nếu Backend chưa có thì đành lấy results
    const totalItems = payload.total || payload.results || vouchers.length;

    return {
      data: vouchers,
      pagination: {
        totalItems,
        limit,
        currentPage,
        totalPages: Math.ceil(totalItems / limit) || 1
      }
    };
  },

  createVoucher: async (payload: CreateVoucherPayload): Promise<Voucher> => {
    const { data } = await apiClient.post<ApiResponse<Voucher>>(API_ENDPOINTS.VOUCHER.ADMIN_CREATE, payload);
    return data.data;
  },

  lockVoucher: async (id: string): Promise<Voucher> => {
    const { data } = await apiClient.patch<ApiResponse<Voucher>>(API_ENDPOINTS.VOUCHER.ADMIN_LOCK(id));
    return data.data;
  }
};