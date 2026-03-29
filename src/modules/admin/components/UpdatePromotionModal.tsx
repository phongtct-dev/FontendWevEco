import React from 'react';
import { 
  Dialog, DialogTitle, DialogContent, DialogActions, 
  TextField, Button, Grid as Grid, IconButton, InputAdornment, Typography, Stack, Avatar, Box
} from '@mui/material';
import { Close as CloseIcon, Percent, Label } from '@mui/icons-material';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import dayjs from 'dayjs';
import { AxiosError } from 'axios';

import { promotionService } from '../services/promotionService';
import type { Product, PromotionPayload } from '@/types/product';
import type { ApiError } from '@/types/api';
import { getErrorMessage } from '@/utils/error-helper';

const PromotionSchema = Yup.object().shape({
  discountPercent: Yup.number().min(1, 'Tối thiểu 1%').max(90, 'Tối đa 90%').required('Bắt buộc'),
  discountStart: Yup.date().required('Bắt buộc'),
  discountEnd: Yup.date().min(Yup.ref('discountStart'), 'Ngày kết thúc phải sau ngày bắt đầu').required('Bắt buộc'),
});

interface Props {
  open: boolean;
  onClose: () => void;
  product: Product | null;
}

export const UpdatePromotionModal: React.FC<Props> = ({ open, onClose, product }) => {
  const queryClient = useQueryClient();

  const { mutate: updateSale, isPending } = useMutation<Product, AxiosError<ApiError>, { id: string; payload: PromotionPayload }>({
    mutationFn: ({ id, payload }) => promotionService.setPromotion(id, payload),
    onSuccess: () => {
      toast.success('Cập nhật thành công!');
      queryClient.invalidateQueries({ queryKey: ['admin-promotions'] });
      onClose();
    },
    onError: (error) => toast.error(getErrorMessage(error) || 'Lỗi cập nhật')
  });

  if (!product) return null;

  const displayImage = typeof product.images?.[0] === 'string' ? product.images[0] : product.images?.[0]?.url;

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle sx={{ fontWeight: 800, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        Thiết lập giảm giá
        <IconButton onClick={onClose} size="small"><CloseIcon /></IconButton>
      </DialogTitle>
      <Formik
        initialValues={{
          discountPercent: product.discountPercent || 10,
          discountStart: product.discountStart ? dayjs(product.discountStart).format('YYYY-MM-DD') : dayjs().format('YYYY-MM-DD'),
          discountEnd: product.discountEnd ? dayjs(product.discountEnd).format('YYYY-MM-DD') : dayjs().add(7, 'day').format('YYYY-MM-DD'),
        }}
        validationSchema={PromotionSchema}
        onSubmit={(values) => updateSale({ id: product._id, payload: values })}
      >
        {({ values, errors, touched, handleChange }) => (
          <Form>
            <DialogContent dividers>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} alignItems="center" sx={{ p: 1.5, bgcolor: 'grey.50', borderRadius: 2 }}>
                  <Avatar src={displayImage} variant="rounded" sx={{ width: 50, height: 50 }} />
                  <Box overflow="hidden">
                    <Typography variant="subtitle2" noWrap sx={{ fontWeight: 700 }}>{product.name}</Typography>
                    <Typography variant="caption" color="text.secondary">Giá: {product.price.toLocaleString()}₫</Typography>
                  </Box>
                </Stack>
                <Grid container spacing={2}>
                  <Grid size={12}>
                    <TextField fullWidth type="number" name="discountPercent" label="Mức giảm giá (%)" value={values.discountPercent} onChange={handleChange} error={touched.discountPercent && !!errors.discountPercent} helperText={touched.discountPercent && errors.discountPercent} slotProps={{ input: { startAdornment: <InputAdornment position="start"><Percent fontSize="small" /></InputAdornment> } }} />
                  </Grid>
                  <Grid size={12}><TextField fullWidth type="date" name="discountStart" label="Ngày bắt đầu" value={values.discountStart} onChange={handleChange} slotProps={{ inputLabel: { shrink: true } }} /></Grid>
                  <Grid size={12}><TextField fullWidth type="date" name="discountEnd" label="Ngày kết thúc" value={values.discountEnd} onChange={handleChange} slotProps={{ inputLabel: { shrink: true } }} /></Grid>
                </Grid>
              </Stack>
            </DialogContent>
            <DialogActions sx={{ p: 2.5 }}>
              <Button onClick={onClose} color="inherit">Hủy</Button>
              <Button type="submit" variant="contained" disabled={isPending} startIcon={<Label />}>{isPending ? 'Đang lưu...' : 'Áp dụng'}</Button>
            </DialogActions>
          </Form>
        )}
      </Formik>
    </Dialog>
  );
}