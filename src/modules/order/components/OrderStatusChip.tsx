import { Chip, type ChipProps } from '@mui/material';
import type { OrderStatus } from '@/types/order';

// Định nghĩa kiểu dữ liệu cho cấu hình status
type StatusConfig = {
  label: string;
  color: ChipProps['color'];
};

// Sử dụng Record với Key là OrderStatus đã định nghĩa
const STATUS_MAP: Record<OrderStatus, StatusConfig> = {
  PENDING: { label: 'Chờ xử lý', color: 'warning' },
  CONFIRMED: { label: 'Đã xác nhận', color: 'info' },
  SHIPPING: { label: 'Đang giao hàng', color: 'primary' },
  DELIVERED: { label: 'Đã giao hàng', color: 'success' },
  SUCCESS: { label: 'Hoàn thành', color: 'success' },
  CANCELLED: { label: 'Đã hủy', color: 'error' },
};

interface OrderStatusChipProps {
  status: OrderStatus;
}

export const OrderStatusChip = ({ status }: OrderStatusChipProps) => {
  const config = STATUS_MAP[status] || { label: status, color: 'default' };
  
  return (
    <Chip 
      label={config.label} 
      color={config.color} 
      size="small" 
      variant="outlined"
      sx={{ fontWeight: 600, borderRadius: '6px' }} 
    />
  );
};