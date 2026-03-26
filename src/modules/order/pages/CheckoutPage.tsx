import React from 'react';
import { 
  Container, Typography, Paper, Button, RadioGroup, 
  FormControlLabel, Radio, Stack, Box, Divider, TextField 
} from '@mui/material';
import Grid from '@mui/material/Grid'; // Khuyên dùng Grid2 cho MUI v7
import { useFormik } from 'formik';
import { useCheckout } from '../hooks/useCheckout';
import { useAuthStore } from '@/store/useAuthStore';
import { useCart } from '@/modules/cart/hooks/useCart';
import { useCheckoutLogic } from '../hooks/useCheckoutLogic'; // Hook xử lý voucher (viết thêm)

const CheckoutPage = () => {
  const { user } = useAuthStore();
  const { cart } = useCart();
  const { mutate: processOrder, isPending } = useCheckout();
  
  // Logic xử lý Voucher (Tách biệt logic)
  const [voucherCode, setVoucherCode] = React.useState('');
  const { appliedVoucher, handleCheckVoucher, isCheckingVoucher } = useCheckoutLogic();

  const formik = useFormik({
    initialValues: {
      paymentMethod: 'COD' as 'COD' | 'ONLINE',
    },
    onSubmit: (values) => {
      if (!user?.address || !user?.phone) return;

      processOrder({
        shippingAddress: {
          fullName: user.fullName,
          phone: user.phone,
          address: user.address,
        },
        paymentMethod: values.paymentMethod,
        voucherCode: appliedVoucher?.code,
      });
    },
  });

  const finalTotal = appliedVoucher 
    ? appliedVoucher.finalTotal 
    : (cart?.cartStats.totalFinalPrice || 0);

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      <form onSubmit={formik.handleSubmit}>
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 8 }}>
            <Stack spacing={3}>
              {/* 1. Thông tin vận chuyển */}
              <Typography variant="h5" fontWeight={700}>Thông tin giao hàng</Typography>
              <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
                <Typography fontWeight={600}>{user?.fullName}</Typography>
                <Typography color="text.secondary">{user?.phone}</Typography>
                <Typography color="text.secondary">{user?.address}</Typography>
              </Paper>

              {/* 2. Phương thức thanh toán */}
              <Typography variant="h5" fontWeight={700}>Phương thức thanh toán</Typography>
              <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
                <RadioGroup name="paymentMethod" value={formik.values.paymentMethod} onChange={formik.handleChange}>
                  <FormControlLabel value="COD" control={<Radio />} label="Thanh toán khi nhận hàng (COD)" />
                  <FormControlLabel value="ONLINE" control={<Radio />} label="Thanh toán qua thẻ (Stripe)" />
                </RadioGroup>
              </Paper>

              {/* 3. Danh sách sản phẩm (Tái sử dụng style từ giỏ hàng) */}
              <Typography variant="h5" fontWeight={700}>Sản phẩm</Typography>
              <Paper variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
                {cart?.items.map((item) => (
                  <Box key={item._id} sx={{ display: 'flex', justifyContent: 'space-between', py: 1 }}>
                    <Typography variant="body2">{item.product.name} x {item.quantity}</Typography>
                    <Typography variant="body2" fontWeight={600}>
                      {(item.product.finalPrice * item.quantity).toLocaleString()}đ
                    </Typography>
                  </Box>
                ))}
              </Paper>
            </Stack>
          </Grid>

          {/* CỘT PHẢI: THANH TOÁN */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Paper sx={{ p: 3, borderRadius: 4, bgcolor: 'grey.50', position: 'sticky', top: 20 }}>
              <Typography variant="h6" mb={2} fontWeight={700}>Mã giảm giá</Typography>
              <Stack direction="row" spacing={1} mb={3}>
                <TextField 
                  fullWidth size="small" placeholder="Nhập mã..." 
                  value={voucherCode} onChange={(e) => setVoucherCode(e.target.value)}
                />
                <Button 
                  variant="outlined" 
                  disabled={isCheckingVoucher || !voucherCode}
                  onClick={() => handleCheckVoucher(voucherCode)}
                >
                  Áp dụng
                </Button>
              </Stack>

              <Divider sx={{ my: 2 }} />

              <Stack spacing={2}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography color="text.secondary">Tiền hàng:</Typography>
                  <Typography>{cart?.cartStats.totalFinalPrice.toLocaleString()}đ</Typography>
                </Box>
                
                {appliedVoucher && (
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography color="error.main">Giảm giá ({appliedVoucher.code}):</Typography>
                    <Typography color="error.main">-{appliedVoucher.discountAmount.toLocaleString()}đ</Typography>
                  </Box>
                )}

                <Divider />
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="h6" fontWeight={800}>Tổng thanh toán:</Typography>
                  <Typography variant="h6" fontWeight={800} color="primary">
                    {finalTotal.toLocaleString()}đ
                  </Typography>
                </Box>

                <Button
                  fullWidth variant="contained" size="large" type="submit"
                  disabled={isPending}
                  sx={{ py: 1.5, fontWeight: 900, mt: 2 }}
                >
                  {formik.values.paymentMethod === 'ONLINE' ? 'THANH TOÁN QUA STRIPE' : 'XÁC NHẬN ĐẶT HÀNG'}
                </Button>
              </Stack>
            </Paper>
          </Grid>
        </Grid>
      </form>
    </Container>
  );
};

export default CheckoutPage;