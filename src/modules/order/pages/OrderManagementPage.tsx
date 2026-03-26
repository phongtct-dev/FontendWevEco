import React, { useState } from 'react';
import { 
  Box, Typography, Paper, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, IconButton, 
  TextField, MenuItem, Stack 
} from '@mui/material';
import { Search, Visibility } from '@mui/icons-material';
import { useQuery } from '@tanstack/react-query';

import { orderService } from '@/modules/order/services/orderService';
import { useOrderActions } from '@/modules/order/hooks/useOrderActions';
import { OrderStatusChip } from '@/modules/order/components/OrderStatusChip';
import { OrderDetailModal } from '../components/OrderDetailModal';
import AppPagination from '@/components/ui/AppPagination';
import type { Order, OrderStatus } from '@/types/order';
import { useTableFilters } from '../hooks/useTableFilters';

// Cấu hình luồng trạng thái
const NEXT_STATUS_MAP: Record<OrderStatus, OrderStatus[]> = {
  PENDING: ["CONFIRMED", "CANCELLED"],
  CONFIRMED: ["SHIPPING", "CANCELLED"],
  SHIPPING: ["DELIVERED"],
  DELIVERED: ["SUCCESS"],
  SUCCESS: [],
  CANCELLED: [],
};

const STATUS_LABELS: Record<OrderStatus, string> = {
  PENDING: "Chờ xử lý",
  CONFIRMED: "Xác nhận",
  SHIPPING: "Giao hàng",
  DELIVERED: "Đã giao hàng",
  SUCCESS: "Hoàn thành",
  CANCELLED: "Hủy đơn",
};

const OrderManagementPage: React.FC = () => {
  const { params, updateFilters } = useTableFilters();
  const { updateStatus } = useOrderActions();
  
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ['admin-orders', params],
    queryFn: () => orderService.getAllOrders(params),
  });

  const handleStatusChange = async (orderId: string, newStatus: OrderStatus) => {
    await updateStatus({ id: orderId, status: newStatus });
  };

  const handleOpenDetail = (order: Order) => {
    setSelectedOrder(order);
    setIsDetailOpen(true);
  };

  return (
    <Box>
      <Typography variant="h5" fontWeight={800} mb={3}>Quản lý đơn hàng</Typography>

      <Paper sx={{ p: 2, mb: 3, borderRadius: 2 }}>
        <Stack direction="row" spacing={2}>
          <TextField
            size="small"
            placeholder="Tìm mã đơn, tên khách..."
            value={params.keyword || ''}
            onChange={(e) => updateFilters({ keyword: e.target.value, page: 1 })}
            slotProps={{ input: { startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} /> } }}
            sx={{ width: 300 }}
          />
          <TextField
            select
            size="small"
            label="Trạng thái"
            value={params.status || ''}
            onChange={(e) => updateFilters({ status: e.target.value, page: 1 })}
            sx={{ width: 200 }}
          >
            <MenuItem value="">Tất cả trạng thái</MenuItem>
            {Object.entries(STATUS_LABELS).map(([value, label]) => (
              <MenuItem key={value} value={value}>{label}</MenuItem>
            ))}
          </TextField>
        </Stack>
      </Paper>

      <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
        <Table>
          <TableHead sx={{ bgcolor: 'grey.50' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>Mã đơn</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Khách hàng</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Tổng tiền</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Trạng thái</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Cập nhật nhanh</TableCell>
              <TableCell align="right" sx={{ fontWeight: 700 }}>Thao tác</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {isLoading ? (
               <TableRow><TableCell colSpan={6} align="center">Đang tải...</TableCell></TableRow>
            ) : data?.orders.map((order) => {
              const possibleNextStatus = NEXT_STATUS_MAP[order.status];
              const isLocked = possibleNextStatus.length === 0;

              return (
                <TableRow key={order._id} hover>
                  <TableCell 
                    onClick={() => handleOpenDetail(order)}
                    sx={{ cursor: 'pointer', color: 'primary.main', fontWeight: 600 }}
                  >
                    #{order._id.slice(-6).toUpperCase()}
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" fontWeight={600}>{order.shippingAddress.fullName}</Typography>
                    <Typography variant="caption" color="text.secondary">{order.shippingAddress.phone}</Typography>
                  </TableCell>
                  <TableCell>{order.finalAmount.toLocaleString()}đ</TableCell>
                  <TableCell><OrderStatusChip status={order.status} /></TableCell>
                  <TableCell>
                    <TextField
                      select
                      size="small"
                      value={order.status}
                      disabled={isLocked}
                      onChange={(e) => handleStatusChange(order._id, e.target.value as OrderStatus)}
                      sx={{ width: 160 }}
                    >
                      {/* Trạng thái hiện tại (để hiển thị) */}
                      <MenuItem value={order.status} disabled>
                        {STATUS_LABELS[order.status]}
                      </MenuItem>
                      
                      {/* Các trạng thái kế tiếp hợp lệ */}
                      {possibleNextStatus.map((next) => (
                        <MenuItem key={next} value={next}>
                          Chuyển sang: {STATUS_LABELS[next]}
                        </MenuItem>
                      ))}
                    </TextField>
                  </TableCell>
                  <TableCell align="right">
                    <IconButton onClick={() => handleOpenDetail(order)} color="info">
                      <Visibility />
                    </IconButton>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      <AppPagination 
        metadata={data?.pagination} 
        onPageChange={(p) => updateFilters({ page: p })}
        onLimitChange={(l) => updateFilters({ limit: l })}
      />

      <OrderDetailModal 
        open={isDetailOpen} 
        order={selectedOrder} 
        onClose={() => setIsDetailOpen(false)} 
      />
    </Box>
  );
};

export default OrderManagementPage;