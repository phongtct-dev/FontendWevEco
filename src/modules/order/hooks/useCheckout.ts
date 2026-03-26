import { useMutation, useQueryClient } from '@tanstack/react-query';
import { orderService } from '../services/orderService';
import type { CheckoutPayload, CheckoutResponse } from '@/types/order';
import type { ApiError } from '@/types/auth'; // Import interface lỗi của bạn
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { AxiosError } from 'axios';

export const useCheckout = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  // TData bây giờ là CheckoutResponse['data'] vì Service trả về data.data
  return useMutation<CheckoutResponse['data'], AxiosError<ApiError>, CheckoutPayload>({
    mutationFn: (payload) => orderService.checkout(payload),
    onSuccess: (data) => {
      // Bây giờ 'data' chính là payload sạch: { _id, checkoutUrl }
      const { checkoutUrl, _id } = data;

      if (checkoutUrl) {
        toast.loading('Đang chuyển hướng đến trang thanh toán...');
        setTimeout(() => {
          window.location.href = checkoutUrl;
        }, 1000);
      } else {
        queryClient.invalidateQueries({ queryKey: ['cart'] });
        toast.success('Đặt hàng thành công!');
        navigate(`/order-success/${_id}`);
      }
    },
    onError: (error) => {
      const message = error.response?.data?.message || 'Có lỗi xảy ra khi đặt hàng';
      toast.error(message);
    }
  });
};