import React, { useEffect } from 'react';
import { useParams, Link as RouterLink } from 'react-router-dom';
import { 
  Container, Typography, Paper, Button, Box, 
  Stack, Divider, CircularProgress,
} from '@mui/material';
import Grid from '@mui/material/Grid'; // Lưu ý: MUI v7 nên dùng Grid2
import { CheckCircle, ArrowForward, Home } from '@mui/icons-material';
import { useOrderDetails } from '../hooks/useOrderDetails';
import { triggerSuccessConfetti } from '@/utils/effects'; // Sử dụng Utils

const OrderSuccessPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  
  // Logic: Tách biệt API gọi dữ liệu
  const { data: order, isLoading, isError } = useOrderDetails(id);

  // Effect: Xử lý Side Effect (Pháo hoa)
  useEffect(() => {
    if (order?.paymentStatus === 'PAID' || order?.paymentMethod === 'COD') {
      triggerSuccessConfetti();
    }
  }, [order?.paymentStatus, order?.paymentMethod]);

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 20 }}>
        <CircularProgress size={60} />
      </Box>
    );
  }

  if (isError || !order) {
    return (
      <Container maxWidth="sm" sx={{ py: 10, textAlign: 'center' }}>
        <Typography variant="h5" color="error" fontWeight={700}>
          Không tìm thấy thông tin đơn hàng!
        </Typography>
        <Button component={RouterLink} to="/" variant="contained" sx={{ mt: 3 }}>
          Quay lại trang chủ
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: { xs: 4, md: 8 } }}>
      <Paper 
        elevation={0} 
        variant="outlined" 
        sx={{ 
          p: { xs: 3, md: 6 }, 
          borderRadius: 4, 
          textAlign: 'center',
          bgcolor: 'background.paper'
        }}
      >
        <Stack spacing={3} alignItems="center">
          <CheckCircle sx={{ fontSize: 80, color: 'success.main' }} />
          
          <Box>
            <Typography variant="h3" fontWeight={900} letterSpacing="-1px">
              Đặt hàng thành công!
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
              Chào <strong>{order.shippingAddress.fullName}</strong>, đơn hàng 
              <Box component="span" sx={{ color: 'primary.main', fontWeight: 700 }}> #{order._id.slice(-8).toUpperCase()} </Box> 
              đã được ghi nhận.
            </Typography>
          </Box>

          <Divider sx={{ width: '100%', borderStyle: 'dashed' }} />

          <Grid container spacing={4} sx={{ width: '100%', textAlign: 'left' }}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography fontWeight={800} color="text.primary">📍 Thông tin nhận hàng</Typography>
              <Typography variant="body2" sx={{ mt: 1 }}>{order.shippingAddress.address}</Typography>
              <Typography variant="body2" color="text.secondary">{order.shippingAddress.phone}</Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography fontWeight={800} color="text.primary">💳 Thanh toán</Typography>
              <Typography variant="body2" sx={{ mt: 1 }}>
                {order.paymentMethod === 'ONLINE' ? 'Chuyển khoản / Stripe' : 'Thanh toán COD'}
              </Typography>
              <Box 
                sx={{ 
                  display: 'inline-block', mt: 1, px: 1.5, py: 0.5, borderRadius: 1, 
                  fontSize: '0.75rem', fontWeight: 700,
                  bgcolor: order.paymentStatus === 'PAID' ? 'success.dark' : 'warning.dark',
                  color: '#fff'
                }}
              >
                {order.paymentStatus === 'PAID' ? 'ĐÃ THANH TOÁN' : 'CHỜ THANH TOÁN'}
              </Box>
            </Grid>
          </Grid>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ width: '100%', pt: 2 }}>
            <Button 
              fullWidth 
              component={RouterLink} 
              to="/" 
              variant="outlined" 
              startIcon={<Home />}
              sx={{ py: 1.5, borderRadius: 2 }}
            >
              Tiếp tục mua sắm
            </Button>
            <Button 
              fullWidth 
              component={RouterLink} 
              to={`/orders/${order._id}`} 
              variant="contained" 
              endIcon={<ArrowForward />}
              sx={{ py: 1.5, borderRadius: 2, fontWeight: 700 }}
            >
              Theo dõi đơn hàng
            </Button>
          </Stack>
        </Stack>
      </Paper>
    </Container>
  );
};

export default OrderSuccessPage;