import apiClient from '@/api/apiClient';
import { API_ENDPOINTS } from '@/constants/endpoints';
import type { ApiResponse, BaseQueryParams } from '@/types/api';
import type { Voucher, VoucherListContainer, CreateVoucherPayload } from '@/types/voucher';
import { cleanParams } from '@/utils/api-helper';

interface RawVoucherResponse {
  results: number; // Backend trả về trường này
  data: Voucher[];  // Backend trả về mảng nằm trong data
}

export const voucherService = {
  // 1. Lấy danh sách (Backend là /voucher/all)
  getAllVouchers: async (params: BaseQueryParams): Promise<VoucherListContainer> => {
    const sanitizedParams = cleanParams(params);
    
    const { data } = await apiClient.get<ApiResponse<RawVoucherResponse>>(
      API_ENDPOINTS.VOUCHER.ADMIN_ALL, 
      { params: sanitizedParams }
    );

    const payload = data.data;
    const limit = Number(params.limit) || 10;
    const currentPage = Number(params.page) || 1;
    const totalItems = payload.results || 0; // Giả lập dựa trên results hoặc dùng total nếu có

    return {
      data: payload.data,
      pagination: {
        totalItems,
        limit,
        currentPage,
        totalPages: Math.ceil(totalItems / limit) || 1
      }
    };
  },

  // 2. Tạo mới (Backend là /voucher/create)
  createVoucher: async (payload: CreateVoucherPayload): Promise<Voucher> => {
    const { data } = await apiClient.post<ApiResponse<Voucher>>(
      API_ENDPOINTS.VOUCHER.ADMIN_CREATE, 
      payload
    );
    return data.data;
  },

  // 3. Khóa voucher (Backend là /voucher/lock/:id)
  lockVoucher: async (id: string): Promise<Voucher> => {
    const { data } = await apiClient.patch<ApiResponse<Voucher>>(
      API_ENDPOINTS.VOUCHER.ADMIN_LOCK(id)
    );
    return data.data;
  }
};