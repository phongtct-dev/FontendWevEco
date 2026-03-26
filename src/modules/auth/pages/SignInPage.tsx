import React from 'react';
import { Box, Button, TextField, Typography, Paper, Stack } from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useSignIn } from '../hooks/useSignIn';
import { useCart } from '@/modules/cart/hooks/useCart';
import { useAuthStore } from '@/store/useAuthStore';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import type { AxiosError } from 'axios';


interface ApiError {
  message: string;
}

const validationSchema = Yup.object({
  email: Yup.string().email('Email không hợp lệ').required('Bắt buộc nhập email'),
  password: Yup.string().min(6, 'Mật khẩu ít nhất 6 ký tự').required('Bắt buộc nhập mật khẩu'),
});

const SignInPage: React.FC = () => {
  const navigate = useNavigate();
  const { setAuth } = useAuthStore(); // Bây giờ setAuth đã chuẩn trong store
  const { mergeCart } = useCart();
  const { mutate: signIn, isPending } = useSignIn();

  const formik = useFormik({
    initialValues: { email: '', password: '' },
    validationSchema,
    onSubmit: (values) => {
      signIn(values, {
        onSuccess: async (data) => {
          if (data.user) {
            // Gọi setAuth với 2 tham số như backend trả về
            setAuth(data.user, data.accessToken); 
            
            toast.success('Đăng nhập thành công!');
            
            // Đồng bộ giỏ hàng
            await mergeCart();
            
            navigate('/');
          }
        },
        onError: (error) => {
          const axiosError = error as AxiosError<ApiError>;
          const errorMessage = axiosError.response?.data?.message || 'Đăng nhập thất bại';
          toast.error(errorMessage);
        }
      });
    },
  });

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '70vh' }}>
      <Paper elevation={0} sx={{ p: 4, width: '100%', maxWidth: 400, border: '1px solid', borderColor: 'divider' }}>
        <Typography variant="h5" fontWeight={700} gutterBottom align="center">
          Chào mừng trở lại
        </Typography>
        <Typography variant="body2" color="text.secondary" align="center" sx={{ mb: 3 }}>
          Vui lòng đăng nhập để tiếp tục mua sắm
        </Typography>

        <form onSubmit={formik.handleSubmit}>
          <Stack spacing={2}>
            <TextField
              fullWidth
              id="email"
              name="email"
              label="Email"
              autoComplete="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.email && Boolean(formik.errors.email)}
              helperText={formik.touched.email && formik.errors.email}
            />
            <TextField
              fullWidth
              id="password"
              name="password"
              label="Mật khẩu"
              type="password"
              autoComplete="current-password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.password && Boolean(formik.errors.password)}
              helperText={formik.touched.password && formik.errors.password}
            />
            <Button
              fullWidth
              variant="contained"
              size="large"
              type="submit"
              disabled={isPending}
              sx={{ py: 1.5, mt: 1, fontWeight: 700 }}
            >
              {isPending ? 'Đang xử lý...' : 'Đăng nhập'}
            </Button>
          </Stack>
        </form>
      </Paper>
    </Box>
  );
};

export default SignInPage;