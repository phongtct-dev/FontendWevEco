import React from 'react';
import { 
  Dialog, DialogTitle, DialogContent, DialogActions, 
  TextField, Button, MenuItem, Grid as Grid, 
  IconButton 
} from '@mui/material';
import { Close as CloseIcon } from '@mui/icons-material';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { AxiosError } from 'axios';

import { adminService } from '../services/adminService';
import type { ApiError } from '@/types/api';

const EmployeeSchema = Yup.object().shape({
  fullName: Yup.string().required('Họ tên không được để trống'),
  email: Yup.string().email('Email không hợp lệ').required('Bắt buộc'),
  password: Yup.string().min(6, 'Mật khẩu ít nhất 6 ký tự').required('Bắt buộc'),
  role: Yup.string().oneOf(['staff', 'shipper']).required('Vui lòng chọn chức vụ'),
});

interface Props {
  open: boolean;
  onClose: () => void;
}

export const AddEmployeeModal: React.FC<Props> = ({ open, onClose }) => {
  const queryClient = useQueryClient();

  const { mutate: createEmployee, isPending } = useMutation({
    mutationFn: adminService.createEmployee,
    onSuccess: () => {
      toast.success('Thêm nhân viên thành công!');
      queryClient.invalidateQueries({ queryKey: ['admin-employees'] });
      onClose();
    },
    onError: (error: AxiosError<ApiError>) => {
      const message = error.response?.data?.message || 'Có lỗi xảy ra';
      toast.error(message);
    }
  });

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ fontWeight: 800, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        Thêm nhân sự mới
        <IconButton onClick={onClose} size="small"><CloseIcon /></IconButton>
      </DialogTitle>

      <Formik
        initialValues={{
          fullName: '',
          email: '',
          password: '',
          role: 'staff' as 'staff' | 'shipper',
        }}
        validationSchema={EmployeeSchema}
        onSubmit={(values) => createEmployee(values)}
      >
        {({ values, errors, touched, handleChange }) => (
          <Form>
            <DialogContent dividers>
              <Grid container spacing={2}>
                <Grid size={12}>
                  <TextField
                    fullWidth
                    name="fullName"
                    label="Họ và tên"
                    value={values.fullName}
                    onChange={handleChange}
                    error={touched.fullName && Boolean(errors.fullName)}
                    helperText={touched.fullName && errors.fullName}
                  />
                </Grid>

                <Grid size={12}>
                  <TextField
                    fullWidth
                    name="email"
                    label="Địa chỉ Email"
                    value={values.email}
                    onChange={handleChange}
                    error={touched.email && Boolean(errors.email)}
                    helperText={touched.email && errors.email}
                  />
                </Grid>

                <Grid size={12}>
                  <TextField
                    fullWidth
                    type="password"
                    name="password"
                    label="Mật khẩu khởi tạo"
                    value={values.password}
                    onChange={handleChange}
                    error={touched.password && Boolean(errors.password)}
                    helperText={touched.password && errors.password}
                  />
                </Grid>

                <Grid size={12}>
                  <TextField
                    select
                    fullWidth
                    name="role"
                    label="Chức vụ"
                    value={values.role}
                    onChange={handleChange}
                  >
                    <MenuItem value="staff">Nhân viên kho (Staff)</MenuItem>
                    <MenuItem value="shipper">Nhân viên giao hàng (Shipper)</MenuItem>
                  </TextField>
                </Grid>
              </Grid>
            </DialogContent>

            <DialogActions sx={{ p: 2.5 }}>
              <Button onClick={onClose} color="inherit">Hủy</Button>
              <Button 
                type="submit" 
                variant="contained" 
                disabled={isPending}
                sx={{ px: 4 }}
              >
                {isPending ? 'Đang tạo...' : 'Tạo tài khoản'}
              </Button>
            </DialogActions>
          </Form>
        )}
      </Formik>
    </Dialog>
  );
};