import React from 'react';
import { Container, Paper, TextField, Typography, Button, Stack, Avatar } from '@mui/material';
import Grid from '@mui/material/Grid';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useAuthStore } from '@/store/useAuthStore';
import { useUpdateProfile } from '../hooks/useUpdateProfile';



const UpdateProfilePage: React.FC = () => {
  const { user } = useAuthStore();
  const { mutate: updateProfile, isPending } = useUpdateProfile();

  const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
    const [preview, setPreview] = React.useState('');

  const formik = useFormik({
    initialValues: {
      fullName: user?.fullName || '',
      phone: user?.phone || '',
      address: user?.address || '',
      avatar: user?.avatar || ''
    },
    enableReinitialize: true,
    validationSchema: Yup.object({
      fullName: Yup.string().required('Không được để trống họ tên'),
      phone: Yup.string().matches(/^[0-9]+$/, 'Số điện thoại không hợp lệ'),
      address: Yup.string().required('Địa chỉ là bắt buộc')
    }),
    onSubmit: (values) => {
      
// 1. Khởi tạo FormData (Sửa lỗi: Cannot find name 'formData')
  const formData = new FormData();
  
  // 2. Append các trường text
  formData.append('fullName', values.fullName);
  if (values.phone) formData.append('phone', values.phone);
  formData.append('address', values.address);

  // 3. Append file ảnh nếu người dùng có chọn ảnh mới
  if (selectedFile) {
    formData.append('avatar', selectedFile); 
  }

  // 4. Gửi FormData qua hook
  updateProfile(formData);
    }
  });

  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <Paper elevation={0} variant="outlined" sx={{ p: 4, borderRadius: 4 }}>
        <Typography variant="h4" fontWeight={800} mb={4}>Cập nhật hồ sơ</Typography>
        
        <form onSubmit={formik.handleSubmit}>
          <Grid container spacing={4}>
            {/* Phần Avatar */}
            <Grid size={{ xs: 12, md: 4 }}>
              <Stack alignItems="center" spacing={2}>
                <Avatar 
                  src={preview || formik.values.avatar}
                  sx={{ width: 120, height: 120, border: '4px solid #f0f0f0' }} 
                />
                <Button variant="outlined" size="small" component="label">
                  Đổi ảnh
                  <input   type="file"
  hidden
  accept="image/*"
  onChange={(e) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file); // ✅ file thật
      setPreview(URL.createObjectURL(file)); // preview
    }
  }} />
                </Button>
              </Stack>
            </Grid>

            {/* Phần Form Fields */}
            <Grid size={{ xs: 12, md: 8 }}>
              <Stack spacing={3}>
                <TextField
                  fullWidth
                  label="Họ và tên"
                  name="fullName"
                  value={formik.values.fullName}
                  onChange={formik.handleChange}
                  error={formik.touched.fullName && Boolean(formik.errors.fullName)}
                  helperText={formik.touched.fullName && formik.errors.fullName}
                />
                <TextField
                  fullWidth
                  label="Số điện thoại"
                  name="phone"
                  value={formik.values.phone}
                  onChange={formik.handleChange}
                  error={formik.touched.phone && Boolean(formik.errors.phone)}
                  helperText={formik.touched.phone && formik.errors.phone}
                />
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  label="Địa chỉ giao hàng"
                  name="address"
                  value={formik.values.address}
                  onChange={formik.handleChange}
                  error={formik.touched.address && Boolean(formik.errors.address)}
                  helperText={formik.touched.address && formik.errors.address}
                />
                <Button 
                  type="submit" 
                  variant="contained" 
                  size="large" 
                  disabled={isPending}
                  sx={{ py: 1.5, fontWeight: 700 }}
                >
                  {isPending ? 'Đang lưu...' : 'Lưu thay đổi'}
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </form>
      </Paper>
    </Container>
  );
};

export default UpdateProfilePage;