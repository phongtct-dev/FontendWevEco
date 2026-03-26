// src/components/ui/AppPagination.tsx
import React from 'react';
import { Pagination as MuiPagination, Stack, Typography, Select, MenuItem, Box, Divider } from '@mui/material';
import type { Pagination as PaginationType } from '@/types/api';

interface AppPaginationProps {
  metadata?: PaginationType;
  onPageChange: (page: number) => void;
  onLimitChange?: (limit: number) => void;
  disabled?: boolean;
}

const AppPagination: React.FC<AppPaginationProps> = ({ 
  metadata, 
  onPageChange, 
  onLimitChange,
  disabled = false 
}) => {
  // Lấy dữ liệu an toàn và ép kiểu
  const totalItems = Number(metadata?.totalItems) || 0;
  const limit = Number(metadata?.limit) || 10;
  const currentPage = Number(metadata?.currentPage) || 1;
  
  // Tự tính tổng số trang: ví dụ 500 items / 10 per page = 50 trang
  const totalPages = metadata?.totalPages || Math.ceil(totalItems / limit);

  // LOG để bạn kiểm tra trong F12
  console.log('Pagination Debug:', { totalItems, limit, totalPages, currentPage });

  // Chỉ ẩn nếu thực sự không có kết quả nào
  if (totalItems === 0) return null;

  return (
    <Box sx={{ mt: 3, pb: 4 }}>
      <Divider sx={{ mb: 2, borderStyle: 'dashed' }} />
      <Stack 
        direction={{ xs: 'column', sm: 'row' }} 
        justifyContent="space-between" 
        alignItems="center" 
        spacing={2}
      >
        <Typography variant="body2" color="text.secondary">
          Hiển thị <b>{limit}</b> / <b>{totalItems}</b> kết quả (Trang {currentPage}/{totalPages})
        </Typography>

        <Stack direction="row" alignItems="center" spacing={2}>
          {onLimitChange && (
            <Select
              size="small"
              value={limit}
              onChange={(e) => onLimitChange(Number(e.target.value))}
              sx={{ height: 32, fontSize: '0.8125rem' }}
            >
              {[10, 20, 50, 100].map((size) => (
                <MenuItem key={size} value={size}>{size} / trang</MenuItem>
              ))}
            </Select>
          )}

          <MuiPagination 
            count={totalPages} // Đảm bảo số này > 1 để hiện nút
            page={currentPage} 
            onChange={(_, value) => onPageChange(value)}
            color="primary"
            shape="rounded"
            disabled={disabled || totalPages <= 1}
          />
        </Stack>
      </Stack>
    </Box>
  );
};

export default AppPagination;