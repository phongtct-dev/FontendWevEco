import { useState } from 'react';
import { orderService } from '../services/orderService';
import toast from 'react-hot-toast';
import { AxiosError } from 'axios';
import type { ApiError } from '@/types/api'; // Sử dụng interface đã tạo ở trên
import type { VoucherCheckResponse } from '@/types/order';

// Định nghĩa kiểu dữ liệu cho Voucher trong Hook


export const useCheckoutLogic = () => {
  // Đồng bộ AppliedVoucher với CheckoutResponse['data']
  const [appliedVoucher, setAppliedVoucher] = useState<VoucherCheckResponse['data'] | null>(null);
  const [isCheckingVoucher, setIsCheckingVoucher] = useState(false);

  const handleCheckVoucher = async (code: string) => {
    if (!code.trim()) {
      toast.error('Vui lòng nhập mã voucher');
      return;
    }

    setIsCheckingVoucher(true);
    try {
      // Service trả về data.data, nên type ở đây phải là VoucherCheckResponse['data']
      const responseData = await orderService.checkVoucher(code);
      
      setAppliedVoucher(responseData);
      toast.success(`Đã áp dụng mã ${code}`);
    } catch (error) {
      const err = error as AxiosError<ApiError>;
      const errorMessage = err.response?.data?.message || 'Mã không hợp lệ';
      toast.error(errorMessage);
      setAppliedVoucher(null);
    } finally {
      setIsCheckingVoucher(false);
    }
  };

  return { appliedVoucher, handleCheckVoucher, isCheckingVoucher };
};