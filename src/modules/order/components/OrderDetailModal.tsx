// src/modules/order/components/OrderDetailModal.tsx
import React from 'react';
import { 
  Dialog, DialogTitle, DialogContent, Typography, 
  Table, TableBody, TableCell, TableHead, TableRow, Divider, Box, Stack 
} from '@mui/material';
import type { Order } from '@/types/order';
import { OrderStatusChip } from './OrderStatusChip';

interface Props {
  order: Order | null;
  open: boolean;
  onClose: () => void;
}

export const OrderDetailModal: React.FC<Props> = ({ order, open, onClose }) => {
  if (!order) return null;

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle sx={{ fontWeight: 800 }}>
        Chi tiết đơn hàng: #{order._id.toUpperCase()}
      </DialogTitle>
      
      <DialogContent>
        <Stack spacing={3} sx={{ mt: 1 }}>
          <Box>
            <Typography variant="subtitle2" color="text.secondary">Thông tin giao hàng</Typography>
            <Typography variant="body1"><b>Khách hàng:</b> {order.shippingAddress.fullName}</Typography>
            <Typography variant="body1"><b>SĐT:</b> {order.shippingAddress.phone}</Typography>
            <Typography variant="body1"><b>Địa chỉ:</b> {order.shippingAddress.address}</Typography>
          </Box>

          <Divider />

          <Box>
            <Typography variant="subtitle2" color="text.secondary" mb={1}>Danh sách sản phẩm</Typography>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Sản phẩm</TableCell>
                  <TableCell align="right">Số lượng</TableCell>
                  <TableCell align="right">Giá</TableCell>
                  <TableCell align="right">Tổng</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {order.items.map((item, idx) => (
                  <TableRow key={idx}>
                    <TableCell>{item.name}</TableCell>
                    <TableCell align="right">{item.quantity}</TableCell>
                    <TableCell align="right">{item.price.toLocaleString()}đ</TableCell>
                    <TableCell align="right">{(item.price * item.quantity).toLocaleString()}đ</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>

          <Box sx={{ alignSelf: 'flex-end', textAlign: 'right' }}>
            <Typography variant="h6">Tổng cộng: {order.finalAmount.toLocaleString()}đ</Typography>
            <Stack direction="row" spacing={1} justifyContent="flex-end" mt={1}>
              <Typography variant="body2">Trạng thái:</Typography>
              <OrderStatusChip status={order.status} />
            </Stack>
          </Box>
        </Stack>
      </DialogContent>
    </Dialog>
  ); // Thẻ đóng Dialog ở đây
};