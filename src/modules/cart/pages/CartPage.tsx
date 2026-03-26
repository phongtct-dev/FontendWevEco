import React from 'react';
import { 
  Container, Typography, Box, Paper, Stack, IconButton, 
  Button, Divider, alpha, Skeleton 
} from '@mui/material';
// CRITICAL FIX: Import Grid2 cho MUI v7
import Grid from '@mui/material/Grid'; 
import { Add, Remove, DeleteOutline, ShoppingCartOutlined } from '@mui/icons-material';
import { useCart } from '../hooks/useCart';
import { Link, useNavigate } from 'react-router-dom';

const CartPage = () => {
  const { cart, isLoading, updateQuantity, removeItem } = useCart();
  const navigate = useNavigate();

  const handleUpdateQty = (productId: string, currentQty: number, delta: number) => {
    const newQty = currentQty + delta;
    if (newQty > 0) {
      updateQuantity({ productId, quantity: newQty });
    } else {
      removeItem(productId);
    }
  };

  // UX Improvement: Trạng thái đang tải chuyên nghiệp hơn
  if (isLoading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Skeleton variant="text" width={300} height={60} sx={{ mb: 4 }} />
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 8 }}>
            <Stack spacing={2}>
              {[1, 2].map((i) => (
                <Skeleton key={i} variant="rectangular" height={120} sx={{ borderRadius: 2 }} />
              ))}
            </Stack>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <Skeleton variant="rectangular" height={300} sx={{ borderRadius: 2 }} />
          </Grid>
        </Grid>
      </Container>
    );
  }

  // Trạng thái giỏ hàng trống
  if (!cart || cart.items.length === 0) {
    return (
      <Container sx={{ py: 15, textAlign: 'center' }}>
        <ShoppingCartOutlined sx={{ fontSize: 80, color: 'text.disabled', mb: 2 }} />
        <Typography variant="h5" fontWeight={700} gutterBottom>
          Giỏ hàng của bạn đang trống
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Hãy chọn những sản phẩm tuyệt vời cho giỏ hàng của mình nhé!
        </Typography>
        <Button 
          variant="contained" 
          component={Link} 
          to="/" 
          sx={{ borderRadius: 8, px: 6, py: 1.5, fontWeight: 700 }}
        >
          Tiếp tục mua sắm
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight={900} mb={4}>
        Giỏ hàng <Box component="span" sx={{ color: 'text.secondary', fontWeight: 500 }}>({cart.cartStats.itemCount})</Box>
      </Typography>

      <Grid container spacing={4}>
        {/* CỘT TRÁI: DANH SÁCH SẢN PHẨM */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Stack spacing={2}>
            {cart.items.map((item) => (
              <Paper 
                key={item._id} 
                variant="outlined" 
                sx={{ p: 2, borderRadius: 2, transition: '0.3s', '&:hover': { borderColor: 'primary.main' } }}
              >
                <Grid container spacing={2} alignItems="center">
                  {/* Hình ảnh */}
                  <Grid size={{ xs: 4, sm: 2 }}>
                    <Box 
                      component="img" 
                      src={item.product.images?.[0]?.url || '/placeholder.png'} 
                      sx={{ width: '100%', aspectRatio: '1/1', objectFit: 'cover', borderRadius: 1.5 }} 
                    />
                  </Grid>
                  
                  {/* Thông tin SP */}
                  <Grid size={{ xs: 8, sm: 5 }}>
                    <Typography variant="subtitle1" fontWeight={700} noWrap>{item.product.name}</Typography>
                    <Typography variant="body2" color="text.secondary" gutterBottom>Đơn vị: {item.product.unit}</Typography>
                    <Typography variant="h6" color="primary" sx={{ display: { xs: 'block', sm: 'none' }, fontWeight: 800 }}>
                      {item.product.finalPrice.toLocaleString()}đ
                    </Typography>
                  </Grid>

                  {/* Bộ tăng giảm số lượng */}
                  <Grid size={{ xs: 7, sm: 3 }}>
                    <Stack 
                      direction="row" 
                      alignItems="center" 
                      sx={{ 
                        border: '1px solid', 
                        borderColor: 'divider', 
                        borderRadius: 2, 
                        width: 'fit-content',
                        bgcolor: 'background.default' 
                      }}
                    >
                      <IconButton size="small" onClick={() => handleUpdateQty(item.product._id, item.quantity, -1)}>
                        <Remove fontSize="small" />
                      </IconButton>
                      <Typography sx={{ px: 2, fontWeight: 800, minWidth: 40, textAlign: 'center' }}>
                        {item.quantity}
                      </Typography>
                      <IconButton size="small" onClick={() => handleUpdateQty(item.product._id, item.quantity, 1)}>
                        <Add fontSize="small" />
                      </IconButton>
                    </Stack>
                  </Grid>

                  {/* Thành tiền & Xóa */}
                  <Grid size={{ xs: 5, sm: 2 }} sx={{ textAlign: 'right' }}>
                    <Typography variant="subtitle1" fontWeight={900}>
                      {(item.product.finalPrice * item.quantity).toLocaleString()}đ
                    </Typography>
                    <IconButton 
                      color="error" 
                      size="small" 
                      onClick={() => removeItem(item.product._id)}
                      sx={{ mt: 1 }}
                    >
                      <DeleteOutline />
                    </IconButton>
                  </Grid>
                </Grid>
              </Paper>
            ))}
          </Stack>
        </Grid>

        {/* CỘT PHẢI: TỔNG KẾT ĐƠN HÀNG */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper 
            elevation={0} 
            sx={{ 
              p: 3, 
              borderRadius: 3, 
              position: 'sticky',
              top: 100,
              bgcolor: (theme) => alpha(theme.palette.primary.main, 0.03), 
              border: '1px solid', 
              borderColor: 'primary.light' 
            }}
          >
            <Typography variant="h6" fontWeight={800} mb={3}>Chi tiết thanh toán</Typography>
            <Stack spacing={2}>
              <Stack direction="row" justifyContent="space-between">
                <Typography color="text.secondary">Tạm tính:</Typography>
                <Typography fontWeight={700}>{cart.cartStats.totalOriginalPrice.toLocaleString()}đ</Typography>
              </Stack>
              <Stack direction="row" justifyContent="space-between">
                <Typography color="text.secondary">Giảm giá:</Typography>
                <Typography color="error.main" fontWeight={700}>-{cart.cartStats.totalDiscount.toLocaleString()}đ</Typography>
              </Stack>
              
              <Divider sx={{ my: 1, borderStyle: 'dashed' }} />
              
              <Stack direction="row" justifyContent="space-between">
                <Typography variant="h5" fontWeight={900}>Tổng cộng:</Typography>
                <Typography variant="h5" fontWeight={900} color="primary">
                  {cart.cartStats.totalFinalPrice.toLocaleString()}đ
                </Typography>
              </Stack>

              <Button 
                variant="contained" 
                fullWidth 
                size="large" 
                disableElevation
                onClick={() => navigate('/checkout')}
                sx={{ 
                  mt: 3, 
                  borderRadius: 3, 
                  py: 1.8, 
                  fontWeight: 900,
                  fontSize: '1.1rem',
                  boxShadow: (theme) => `0 8px 16px ${alpha(theme.palette.primary.main, 0.3)}`
                }}
              >
                TIẾN HÀNH THANH TOÁN
              </Button>
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default CartPage;