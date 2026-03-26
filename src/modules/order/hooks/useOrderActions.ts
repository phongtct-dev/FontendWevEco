import { useMutation, useQueryClient } from '@tanstack/react-query';
import { orderService } from '../services/orderService';
import toast from 'react-hot-toast';
import { AxiosError } from 'axios';
import type { ApiError } from '@/types/api'; // Đảm bảo import đúng interface lỗi của bạn
import type { Order, OrderStatus } from '@/types/order';

interface UpdateStatusPayload {
  id: string;
  status: OrderStatus; // Sử dụng OrderStatus thay vì string để chặt chẽ hơn
  note?: string;
}

export const useOrderActions = () => {
  const queryClient = useQueryClient();

  // Định nghĩa rõ các Generic cho useMutation:
  // <TData (Kết quả trả về), TError (Kiểu lỗi), TVariables (Tham số truyền vào)>
  const updateStatusMutation = useMutation<Order, AxiosError<ApiError>, UpdateStatusPayload>({
    mutationFn: ({ id, status, note }) =>
      orderService.updateStatus(id, { status, note }),
    
    onSuccess: (data) => {
      // data lúc này đã được hiểu là kiểu Order, có thuộc tính _id
      toast.success(`Cập nhật đơn hàng #${data._id.slice(-6).toUpperCase()} thành công`);
      
      // Vô hiệu hóa cache để fetch lại danh sách đơn hàng mới nhất
      queryClient.invalidateQueries({ queryKey: ['admin-orders'] });
    },
    
    onError: (error) => {
      // error lúc này là AxiosError<ApiError>, truy cập message an toàn
      const message = error.response?.data?.message || 'Cập nhật trạng thái thất bại';
      toast.error(message);
    },
  });

  return {
    updateStatus: updateStatusMutation.mutateAsync,
    isUpdating: updateStatusMutation.isPending,
  };
};