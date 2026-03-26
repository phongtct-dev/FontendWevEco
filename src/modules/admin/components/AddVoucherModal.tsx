import React from 'react';
import { 
  Dialog, DialogTitle, DialogContent, DialogActions, 
  TextField, Button, Grid as Grid, IconButton, InputAdornment 
} from '@mui/material';
import { Close as CloseIcon, Percent, AccountBalanceWallet, Event, ConfirmationNumber } from '@mui/icons-material';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { AxiosError } from 'axios';

import type { CreateVoucherPayload, Voucher } from '@/types/voucher';
import type { ApiError } from '@/types/api';
import { voucherService } from '@/modules/admin/services/voucherService';

const VoucherSchema = Yup.object().shape({
  code: Yup.string()
    .min(3, 'Mã quá ngắn')
    .max(20, 'Mã quá dài')
    .matches(/^[A-Z0-9]+$/, 'Mã chỉ gồm chữ cái in hoa và số')
    .required('Bắt buộc nhập mã'),
  discountPercentage: Yup.number()
    .min(1, 'Tối thiểu 1%')
    .max(100, 'Tối đa 100%')
    .required('Bắt buộc'),
  maxDiscountAmount: Yup.number()
    .min(1000, 'Tối thiểu 1.000đ')
    .required('Bắt buộc'),
  minOrderAmount: Yup.number()
    .min(0, 'Không được là số âm')
    .required('Bắt buộc'),
  usageLimit: Yup.number()
    .integer('Phải là số nguyên')
    .min(1, 'Ít nhất 1 lượt dùng')
    .required('Bắt buộc'),
  expiryDate: Yup.date()
    .min(new Date(), 'Ngày hết hạn phải ở tương lai')
    .required('Bắt buộc'),
});

interface Props {
  open: boolean;
  onClose: () => void;
}

export const AddVoucherModal: React.FC<Props> = ({ open, onClose }) => {
  const queryClient = useQueryClient();

  const { mutate: createVoucher, isPending } = useMutation<Voucher, AxiosError<ApiError>, CreateVoucherPayload>({
    mutationFn: voucherService.createVoucher,
    onSuccess: () => {
      toast.success('Phát hành voucher thành công!');
      queryClient.invalidateQueries({ queryKey: ['admin-vouchers'] });
      onClose();
    },
    onError: (error) => {
      const message = error.response?.data?.message || 'Lỗi tạo voucher';
      toast.error(message);
    }
  });

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ fontWeight: 800, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        Tạo mã giảm giá mới
        <IconButton onClick={onClose} size="small"><CloseIcon /></IconButton>
      </DialogTitle>

      <Formik
        initialValues={{
          code: '',
          discountPercentage: 10,
          maxDiscountAmount: 50000,
          minOrderAmount: 0,
          usageLimit: 100,
          expiryDate: '',
        }}
        validationSchema={VoucherSchema}
        onSubmit={(values) => {
          createVoucher({ ...values, code: values.code.toUpperCase() });
        }}
      >
        {({ values, errors, touched, handleChange, handleBlur }) => (
          <Form>
            <DialogContent dividers>
              <Grid container spacing={2.5}>
                <Grid size={12}>
                  <TextField
                    fullWidth
                    name="code"
                    label="Mã Voucher (Code)"
                    placeholder="VD: PHUQUOC2026"
                    value={values.code}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.code && Boolean(errors.code)}
                    helperText={touched.code && errors.code}
                    slotProps={{
                      input: {
                        startAdornment: <InputAdornment position="start"><ConfirmationNumber /></InputAdornment>,
                      }
                    }}
                  />
                </Grid>

                <Grid size={6}>
                  <TextField
                    fullWidth
                    type="number"
                    name="discountPercentage"
                    label="Phần trăm giảm (%)"
                    value={values.discountPercentage}
                    onChange={handleChange}
                    error={touched.discountPercentage && Boolean(errors.discountPercentage)}
                    helperText={touched.discountPercentage && errors.discountPercentage}
                    slotProps={{
                      input: {
                        startAdornment: <InputAdornment position="start"><Percent fontSize="small" /></InputAdornment>,
                      }
                    }}
                  />
                </Grid>

                <Grid size={6}>
                  <TextField
                    fullWidth
                    type="number"
                    name="maxDiscountAmount"
                    label="Giảm tối đa (VNĐ)"
                    value={values.maxDiscountAmount}
                    onChange={handleChange}
                    error={touched.maxDiscountAmount && Boolean(errors.maxDiscountAmount)}
                    helperText={touched.maxDiscountAmount && errors.maxDiscountAmount}
                  />
                </Grid>

                <Grid size={6}>
                  <TextField
                    fullWidth
                    type="number"
                    name="minOrderAmount"
                    label="Đơn tối thiểu"
                    value={values.minOrderAmount}
                    onChange={handleChange}
                    slotProps={{
                      input: {
                        startAdornment: <InputAdornment position="start"><AccountBalanceWallet fontSize="small" /></InputAdornment>,
                      }
                    }}
                  />
                </Grid>

                <Grid size={6}>
                  <TextField
                    fullWidth
                    type="number"
                    name="usageLimit"
                    label="Số lượng mã"
                    value={values.usageLimit}
                    onChange={handleChange}
                  />
                </Grid>

                <Grid size={12}>
                  <TextField
                    fullWidth
                    type="date"
                    name="expiryDate"
                    label="Ngày hết hạn"
                    value={values.expiryDate}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.expiryDate && Boolean(errors.expiryDate)}
                    helperText={touched.expiryDate && errors.expiryDate}
                    slotProps={{
                      inputLabel: { shrink: true },
                      input: {
                        startAdornment: <InputAdornment position="start"><Event fontSize="small" /></InputAdornment>,
                      }
                    }}
                  />
                </Grid>
              </Grid>
            </DialogContent>

            <DialogActions sx={{ p: 2.5 }}>
              <Button onClick={onClose} color="inherit">Hủy bỏ</Button>
              <Button 
                type="submit" 
                variant="contained" 
                disabled={isPending}
                sx={{ px: 4, fontWeight: 700 }}
              >
                {isPending ? 'Đang xử lý...' : 'Phát hành Voucher'}
              </Button>
            </DialogActions>
          </Form>
        )}
      </Formik>
    </Dialog>
  );
};