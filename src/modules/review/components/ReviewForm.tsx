// src/modules/review/components/ReviewForm.tsx
import React from 'react';
import { Box, Typography, Rating, TextField, Button, Stack, Paper } from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Star } from '@mui/icons-material';
import { useCreateReview } from '../hooks/useReviewHooks'; // Import hook gộp

interface ReviewFormProps {
  productId: string;
}

const ReviewForm: React.FC<ReviewFormProps> = ({ productId }) => {
  // Hook không cần nhận productId ở đây (Clean & Flexible)
  const { mutate, isPending } = useCreateReview();

  const formik = useFormik({
    initialValues: {
      rating: 5,
      review: '',
    },
    validationSchema: Yup.object({
      rating: Yup.number().min(1, 'Vui lòng chọn số sao').max(5).required(),
      review: Yup.string()
        .min(10, 'Nội dung quá ngắn (tối thiểu 10 ký tự)')
        .required('Vui lòng nhập nội dung đánh giá'),
    }),
    onSubmit: (values, { resetForm }) => {
      // Gửi productId cùng với values (rating, review)
      mutate(
        { productId, ...values },
        { 
          onSuccess: () => resetForm() 
        }
      );
    },
  });

  return (
    <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, bgcolor: 'grey.50', mb: 4 }}>
      <Typography variant="h6" fontWeight={700} gutterBottom>
        Viết đánh giá của bạn
      </Typography>

      <form onSubmit={formik.handleSubmit}>
        <Stack spacing={3}>
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Chất lượng sản phẩm:
            </Typography>
            <Rating
              name="rating"
              value={formik.values.rating}
              onChange={(_, value) => formik.setFieldValue('rating', value)}
              emptyIcon={<Star style={{ opacity: 0.55 }} fontSize="inherit" />}
            />
            {formik.touched.rating && formik.errors.rating && (
              <Typography variant="caption" color="error">{formik.errors.rating}</Typography>
            )}
          </Box>

          <TextField
            fullWidth
            multiline
            rows={3}
            name="review"
            label="Cảm nhận của bạn về sản phẩm..."
            value={formik.values.review}
            onChange={formik.handleChange}
            error={formik.touched.review && Boolean(formik.errors.review)}
            helperText={formik.touched.review && formik.errors.review}
          />

          <Button
            type="submit"
            variant="contained"
            disabled={isPending}
            sx={{ alignSelf: 'flex-end', px: 4, fontWeight: 700, borderRadius: 2 }}
          >
            {isPending ? 'Đang gửi...' : 'Gửi đánh giá'}
          </Button>
        </Stack>
      </form>
    </Paper>
  );
};

export default ReviewForm;