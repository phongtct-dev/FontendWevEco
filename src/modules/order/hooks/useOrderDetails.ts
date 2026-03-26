import { useQuery } from '@tanstack/react-query';
import { orderService } from '../services/orderService';
import type { Order } from '@/types/order';
import { AxiosError } from 'axios';
import type { ApiError } from '@/types/api';

export const useOrderDetails = (orderId: string | undefined) => {
  return useQuery<Order, AxiosError<ApiError>>({
    queryKey: ['order', orderId],
    queryFn: () => orderService.getOrderDetails(orderId!),
    enabled: !!orderId, // Chỉ chạy khi có ID
    staleTime: 0,       // Luôn lấy dữ liệu mới nhất
    retry: 3,           // Thử lại nếu Webhook backend xử lý chậm một chút
  });
};