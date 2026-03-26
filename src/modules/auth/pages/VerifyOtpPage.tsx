import React from 'react';
import { Box, Button, TextField, Typography, Paper, Stack } from '@mui/material';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { useFormik } from 'formik';
import { AxiosError } from 'axios';
import toast from 'react-hot-toast';
import { authService } from '../services/authService';
import type { VerifyOtpCredentials, AuthResponse } from '@/types/auth';

interface ApiError {
  message: string;
}

const VerifyOtpPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const email = searchParams.get('email') || '';

  const mutation = useMutation<AuthResponse, AxiosError<ApiError>, VerifyOtpCredentials>({
    mutationFn: authService.verifyOtp,
    onSuccess: () => {
      toast.success('Xác thực thành công! Hãy đăng nhập.');
      navigate('/sign-in');
    },
    onError: (error) => {
      const message = error.response?.data?.message || 'Mã OTP không chính xác';
      toast.error(message);
    }
  });

  const formik = useFormik<{ providedCode: string }>({
    initialValues: { providedCode: '' },
    onSubmit: (values) => mutation.mutate({ email, providedCode: values.providedCode }),
  });

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
      <Paper sx={{ p: 4, width: '100%', maxWidth: 400, textAlign: 'center' }}>
        <Typography variant="h5" fontWeight={700}>Xác thực Email</Typography>
        <Typography variant="body2" color="text.secondary" mt={1}>
          Mã xác thực đã được gửi đến: <strong>{email}</strong>
        </Typography>

        <form onSubmit={formik.handleSubmit}>
          <Stack spacing={3} mt={4}>
            <TextField
              fullWidth
              label="Mã OTP"
              placeholder="Nhập mã xác thực"
              {...formik.getFieldProps('providedCode')}
              // Senior Note: MUI Material 6+ dùng slotProps.input thay cho inputProps cho style
              slotProps={{
                input: {
                  sx: { textAlign: 'center', letterSpacing: 8, fontSize: '1.5rem' }
                }
              }}
            />
            <Button fullWidth variant="contained" size="large" type="submit" disabled={mutation.isPending}>
              Xác nhận
            </Button>
            <Button 
              variant="text" 
              onClick={() => {
                if (email) {
                  authService.sendOtp(email);
                  toast.success('Đã gửi lại mã OTP');
                }
              }}
            >
              Gửi lại mã
            </Button>
          </Stack>
        </form>
      </Paper>
    </Box>
  );
};

export default VerifyOtpPage;