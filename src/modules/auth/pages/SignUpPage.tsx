import React from 'react';
import { Box, Button, TextField, Typography, Paper, Stack } from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import toast from 'react-hot-toast';
import { authService } from '../services/authService';
import type { SignUpCredentials, AuthResponse } from '@/types/auth';

// Định nghĩa interface lỗi chuẩn từ Backend
interface ApiError {
  message: string;
}

const SignUpPage: React.FC = () => {
  const navigate = useNavigate();

  const mutation = useMutation<AuthResponse, AxiosError<ApiError>, SignUpCredentials>({
    mutationFn: authService.signUp,
    onSuccess: (_, variables) => {
      toast.success('Đăng ký thành công! Vui lòng kiểm tra mã OTP.');
      navigate(`/verify-otp?email=${variables.email}`);
    },
    onError: (error) => {
      const message = error.response?.data?.message || 'Đăng ký thất bại';
      toast.error(message);
    }
  });

  const formik = useFormik<SignUpCredentials>({
    initialValues: { fullName: '', email: '', password: '' },
    validationSchema: Yup.object({
      fullName: Yup.string().required('Bắt buộc nhập họ tên'),
      email: Yup.string().email('Email không hợp lệ').required('Bắt buộc nhập email'),
      password: Yup.string().min(6, 'Tối thiểu 6 ký tự').required('Bắt buộc nhập mật khẩu'),
    }),
    onSubmit: (values) => mutation.mutate(values),
  });

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
      <Paper sx={{ p: 4, width: '100%', maxWidth: 450 }}>
        <Typography variant="h5" fontWeight={700} mb={1}>Tạo tài khoản mới</Typography>
        <form onSubmit={formik.handleSubmit}>
          <Stack spacing={2.5} mt={3}>
            {/* Xóa name="fullName" vì getFieldProps đã bao gồm nó */}
            <TextField 
              fullWidth 
              label="Họ và tên" 
              {...formik.getFieldProps('fullName')} 
              error={formik.touched.fullName && !!formik.errors.fullName} 
              helperText={formik.touched.fullName && formik.errors.fullName} 
            />
            
            <TextField 
              fullWidth 
              label="Email" 
              {...formik.getFieldProps('email')}
              error={formik.touched.email && !!formik.errors.email} 
              helperText={formik.touched.email && formik.errors.email} 
            />
            
            <TextField 
              fullWidth 
              type="password" 
              label="Mật khẩu" 
              {...formik.getFieldProps('password')}
              error={formik.touched.password && !!formik.errors.password} 
              helperText={formik.touched.password && formik.errors.password} 
            />
            
            <Button fullWidth variant="contained" size="large" type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? 'Đang xử lý...' : 'Đăng ký ngay'}
            </Button>
          </Stack>
        </form>
      </Paper>
    </Box>
  );
};

export default SignUpPage;