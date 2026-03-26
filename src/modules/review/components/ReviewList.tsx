// src/modules/review/components/ReviewList.tsx
import React from 'react';
import { Box, Typography, Rating, Avatar, Stack, Divider } from '@mui/material';
import dayjs from 'dayjs';
import { useReviews } from '../hooks/useReviewHooks'; // Import hook gộp
import type { Review } from '@/types/review';

interface Props { productId: string; }

const ReviewList: React.FC<Props> = ({ productId }) => {
  const { data: reviews, isLoading, isError } = useReviews(productId);

  if (isLoading) return <Typography color="text.secondary">Đang tải đánh giá...</Typography>;
  
  if (isError) return <Typography color="error">Không thể tải đánh giá lúc này.</Typography>;

  const safeReviews: Review[] = Array.isArray(reviews) ? reviews : [];

  if (safeReviews.length === 0) {
    return (
      <Box sx={{ py: 4, textAlign: 'center', bgcolor: 'grey.50', borderRadius: 2 }}>
        <Typography color="text.secondary">Sản phẩm này chưa có đánh giá nào.</Typography>
      </Box>
    );
  }

  return (
    <Stack spacing={3} sx={{ mt: 3 }}>
      {safeReviews.map((item: Review) => (
        <Box key={item._id}>
          <Stack direction="row" spacing={2} alignItems="flex-start">
            <Avatar 
              src={item.user.avatar} 
              alt={item.user.fullName}
              sx={{ width: 48, height: 48, border: '1px solid', borderColor: 'divider' }}
            >
              {item.user.fullName.charAt(0)}
            </Avatar>
            <Box flex={1}>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography variant="subtitle2" fontWeight={700}>
                  {item.user.fullName}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {dayjs(item.createdAt).format('DD/MM/YYYY HH:mm')}
                </Typography>
              </Stack>
              
              <Rating value={item.rating} readOnly size="small" sx={{ my: 0.5 }} />
              
              <Typography variant="body2" sx={{ mt: 0.5, color: 'text.primary', lineHeight: 1.6 }}>
                {item.review}
              </Typography>
            </Box>
          </Stack>
          <Divider sx={{ mt: 3 }} />
        </Box>
      ))}
    </Stack>
  );
};

export default ReviewList;