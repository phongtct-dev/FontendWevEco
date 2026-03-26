import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { orderService } from '../services/orderService';
import { 
  Container, Typography, Paper, Stepper, Step, StepLabel, 
  Box, Divider, Stack 
} from '@mui/material';
import Grid from '@mui/material/Grid'; // FIX: Import Grid2

const STEPS = ['PENDING', 'CONFIRMED', 'SHIPPING', 'DELIVERED', 'SUCCESS'];

const OrderTrackingPage = () => {
  const { id } = useParams();

  const { data: order, isLoading } = useQuery({
    queryKey: ['order', id],
    queryFn: () => orderService.getOrderDetails(id!),
    // FIX: Logic Polling chuẩn React Query v5
    refetchInterval: (query) => {
      const status = query.state.data?.status;
      return (status === 'SUCCESS' || status === 'CANCELLED') ? false : 10000;
    },
  });

  if (isLoading) return <Container sx={{ py: 10, textAlign: 'center' }}>Đang tải chi tiết...</Container>;
  if (!order) return <Container sx={{ py: 10 }}>Không tìm thấy đơn hàng</Container>;

  const activeStep = STEPS.indexOf(order.status);

  return (
    <Container maxWidth="md" sx={{ py: 5 }}>
      <Paper variant="outlined" sx={{ p: { xs: 2, md: 4 }, borderRadius: 4 }}>
        <Typography variant="h5" fontWeight={900} mb={1}>Theo dõi đơn hàng</Typography>
        <Typography color="text.secondary" mb={4} variant="body2">ID: {order._id}</Typography>

        <Box sx={{ width: '100%', mb: 6, py: 2 }}>
          <Stepper activeStep={activeStep} alternativeLabel>
            {STEPS.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
        </Box>

        <Divider sx={{ my: 4 }} />

        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography fontWeight={800} gutterBottom>Địa chỉ nhận hàng</Typography>
            <Stack spacing={0.5}>
              <Typography variant="body2" fontWeight={600}>{order.shippingAddress.fullName}</Typography>
              <Typography variant="body2">{order.shippingAddress.phone}</Typography>
              <Typography variant="body2" color="text.secondary">{order.shippingAddress.address}</Typography>
            </Stack>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography fontWeight={800} gutterBottom>Thanh toán</Typography>
            <Stack spacing={0.5}>
              <Typography variant="body2">Hình thức: <b>{order.paymentMethod}</b></Typography>
              <Typography 
                variant="body2" 
                color={order.paymentStatus === 'PAID' ? 'success.main' : 'error.main'}
                sx={{ fontWeight: 700 }}
              >
                Trạng thái: {order.paymentStatus}
              </Typography>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4 }} />

        <Typography fontWeight={800} mb={2}>Chi tiết sản phẩm</Typography>
        <Stack spacing={2}>
          {order.items.map((item, index) => (
            <Box key={index} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="body2">{item.name} <Box component="span" color="text.secondary">x {item.quantity}</Box></Typography>
              <Typography variant="body2" fontWeight={700}>{(item.price * item.quantity).toLocaleString()}đ</Typography>
            </Box>
          ))}
          <Divider />
          <Box sx={{ display: 'flex', justifyContent: 'space-between', pt: 1 }}>
            <Typography variant="h6" fontWeight={900}>Tổng cộng</Typography>
            <Typography variant="h6" color="primary" fontWeight={900}>{order.finalAmount.toLocaleString()}đ</Typography>
          </Box>
        </Stack>
      </Paper>
    </Container>
  );
};

export default OrderTrackingPage;