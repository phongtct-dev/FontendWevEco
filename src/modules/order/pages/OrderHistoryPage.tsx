// src/modules/order/pages/OrderHistoryPage.tsx
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';
import { 
  Container, Typography, Paper, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, Button, Box, CircularProgress 
} from '@mui/material';
import Grid from '@mui/material/Grid'; // MUI v6 khuyến khích dùng Grid2

import { orderService } from '../services/orderService';
import { OrderStatusChip } from '../components/OrderStatusChip';

import AppPagination from '@/components/ui/AppPagination';
import { useTableFilters } from '../hooks/useTableFilters';

const OrderHistoryPage: React.FC = () => {
  const navigate = useNavigate();
  const { params, updateFilters } = useTableFilters(); 

  const { data, isLoading } = useQuery({
    queryKey: ['orders', params],
    queryFn: () => orderService.getUserOrders(params),
  });

  const orders = data?.orders || [];

  if (isLoading) {
    return (
      <Box sx={{ py: 10, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      <Grid container spacing={3}>
        <Grid size={12}>
          <Typography variant="h4" fontWeight={900} mb={2}>Lịch sử mua hàng</Typography>
        </Grid>
        
        <Grid size={12}>
          <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 4, overflow: 'hidden' }}>
            <Table>
              <TableHead sx={{ bgcolor: 'grey.50' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>Mã đơn</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Ngày đặt</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Tổng tiền</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Trạng thái</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700 }}>Thao tác</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {orders.length > 0 ? (
                  orders.map((order) => (
                    <TableRow key={order._id} hover>
                      <TableCell sx={{ fontWeight: 600 }}>#{order._id.slice(-6).toUpperCase()}</TableCell>
                      <TableCell>{dayjs(order.createdAt).format('DD/MM/YYYY HH:mm')}</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>{order.finalAmount.toLocaleString()}đ</TableCell>
                      <TableCell>
                        <OrderStatusChip status={order.status} />
                      </TableCell>
                      <TableCell align="right">
                        <Button 
                          variant="contained" 
                          size="small" 
                          onClick={() => navigate(`/orders/${order._id}`)}
                          sx={{ borderRadius: 2 }}
                        >
                          Chi tiết
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} align="center" sx={{ py: 10 }}>
                      <Typography color="text.secondary">Bạn chưa có đơn hàng nào.</Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>

          <AppPagination 
            metadata={data?.pagination}
            onPageChange={(newPage) => updateFilters({ page: newPage })}
            onLimitChange={(newLimit) => updateFilters({ limit: newLimit })}
            disabled={isLoading}
          />
        </Grid>
      </Grid>
    </Container>
  );
};

export default OrderHistoryPage;