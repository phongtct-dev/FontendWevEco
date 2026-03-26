import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  Box, Typography, Paper, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, Stack, Switch, Avatar, Rating, Chip, CircularProgress 
} from '@mui/material';
import toast from 'react-hot-toast';

import { reviewService } from '../services/reviewService';
import AppPagination from '@/components/ui/AppPagination';

import type { Review } from '@/types/review';
import { useTableFilters } from '@/modules/order/hooks/useTableFilters';

const ReviewManagementPage: React.FC = () => {
  const queryClient = useQueryClient();
  const { params, updateFilters } = useTableFilters();

  const { data, isLoading } = useQuery({
    queryKey: ['admin-reviews', params],
    queryFn: () => reviewService.getAllReviews(params),
  });

  const { mutate: toggleStatus } = useMutation({
    mutationFn: (id: string) => reviewService.toggleReviewStatus(id),
    onSuccess: (res) => {
      const msg = res.active ? 'Đã hiển thị đánh giá' : 'Đã ẩn đánh giá';
      toast.success(msg);
      queryClient.invalidateQueries({ queryKey: ['admin-reviews'] });
    },
    onError: () => toast.error('Không thể cập nhật trạng thái')
  });

  return (
    <Box>
      <Typography variant="h5" fontWeight={800} mb={3}>Quản lý đánh giá khách hàng</Typography>

      <TableContainer component={Paper} sx={{ borderRadius: 3, border: '1px solid #eee', boxShadow: 'none' }}>
        <Table>
          <TableHead sx={{ bgcolor: 'grey.50' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>Khách hàng</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Mức độ</TableCell>
              <TableCell sx={{ fontWeight: 700, width: '40%' }}>Nội dung đánh giá</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Thời gian</TableCell>
              <TableCell align="right" sx={{ fontWeight: 700 }}>Kiểm duyệt</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 6 }}>
                  <CircularProgress size={24} sx={{ mb: 1 }} />
                  <Typography variant="body2">Đang tải dữ liệu...</Typography>
                </TableCell>
              </TableRow>
            ) : data?.data && data.data.length > 0 ? (
              data.data.map((item: Review) => (
                <TableRow key={item._id} hover>
                  <TableCell>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Avatar src={item.user?.avatar} sx={{ width: 32, height: 32 }}>
                        {item.user?.fullName?.charAt(0) || 'U'}
                      </Avatar>
                      <Typography variant="body2" fontWeight={600}>{item.user?.fullName || 'Người dùng ẩn'}</Typography>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <Rating value={item.rating} readOnly size="small" />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ color: item.active ? 'text.primary' : 'text.disabled' }}>
                      {item.review}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="caption" color="text.secondary">
                      {new Date(item.createdAt).toLocaleDateString('vi-VN')}
                    </Typography>
                  </TableCell>
                  <TableCell align="right">
                    <Stack direction="row" spacing={1} alignItems="center" justifyContent="flex-end">
                      <Chip 
                        label={item.active ? "ĐANG HIỆN" : "BỊ ẨN"} 
                        size="small" 
                        color={item.active ? "success" : "default"}
                        sx={{ fontSize: '10px', fontWeight: 700 }}
                      />
                      <Switch 
                        checked={item.active} 
                        onChange={() => toggleStatus(item._id)}
                        size="small"
                      />
                    </Stack>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 6 }}>
                  <Typography color="text.secondary">Không có đánh giá nào được tìm thấy</Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <AppPagination 
        metadata={data?.pagination} 
        onPageChange={(p) => updateFilters({ page: p })}
        onLimitChange={(l) => updateFilters({ limit: l })}
      />
    </Box>
  );
};

export default ReviewManagementPage;