import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  Box, Typography, Paper, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, TextField, Stack, Button, IconButton, Chip 
} from '@mui/material';
import { Add as AddIcon, Lock as LockIcon, Search as SearchIcon } from '@mui/icons-material';
import dayjs from 'dayjs';
import toast from 'react-hot-toast';

import { voucherService } from '../services/voucherService';
import AppPagination from '@/components/ui/AppPagination';
import { useTableFilters } from '@/modules/order/hooks/useTableFilters';
import type { Voucher } from '@/types/voucher';
import { AddVoucherModal } from '../components/AddVoucherModal';

const VoucherManagementPage: React.FC = () => {
  const queryClient = useQueryClient();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  
  // 1. Quản lý bộ lọc (page, limit, keyword)
  const { params, updateFilters } = useTableFilters();

  // 2. Fetch dữ liệu từ API /voucher/all thông qua service
  const { data, isLoading } = useQuery({
    queryKey: ['admin-vouchers', params],
    queryFn: () => voucherService.getAllVouchers(params),
  });

  // 3. Xử lý khóa Voucher
  const { mutate: lockVoucherAction } = useMutation({
    mutationFn: (id: string) => voucherService.lockVoucher(id),
    onSuccess: () => {
      toast.success('Đã vô hiệu hóa mã giảm giá thành công');
      queryClient.invalidateQueries({ queryKey: ['admin-vouchers'] });
    },
    onError: () => toast.error('Không thể khóa voucher này, vui lòng thử lại')
  });

  const handleLock = (id: string, code: string) => {
    if (window.confirm(`Bạn có chắc chắn muốn khóa mã [${code}] vĩnh viễn? Sau khi khóa sẽ không thể mở lại.`)) {
      lockVoucherAction(id);
    }
  };

  return (
    <Box>
      {/* Header Section */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5" fontWeight={800}>Quản lý mã giảm giá</Typography>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />} 
          onClick={() => setIsAddModalOpen(true)}
          sx={{ borderRadius: 2, px: 3 }}
        >
          Tạo Voucher mới
        </Button>
      </Stack>

      {/* Filter Bar */}
      <Paper sx={{ p: 2, mb: 3, borderRadius: 2 }}>
        <TextField
          size="small"
          placeholder="Tìm mã giảm giá (VD: QUATANG2026)..."
          value={params.keyword || ''}
          // Tự động UpperCase để đồng nhất tìm kiếm
          onChange={(e) => updateFilters({ keyword: e.target.value.toUpperCase(), page: 1 })}
          slotProps={{ 
            input: { 
              startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary', fontSize: 20 }} /> 
            } 
          }}
          sx={{ width: 380 }}
        />
      </Paper>

      {/* Main Table */}
      <TableContainer component={Paper} sx={{ borderRadius: 3, border: '1px solid', borderColor: 'divider', boxShadow: 'none' }}>
        <Table>
          <TableHead sx={{ bgcolor: 'grey.50' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>Mã Code</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Ưu đãi (%)</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Lượt dùng (Đã dùng/Tổng)</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Ngày hết hạn</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Trạng thái</TableCell>
              <TableCell align="right" sx={{ fontWeight: 700 }}>Thao tác</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 6 }}>
                  Đang tải danh sách voucher...
                </TableCell>
              </TableRow>
            ) : data?.data && data.data.length > 0 ? (
              data.data.map((v: Voucher) => {
                const isExpired = dayjs(v.expiryDate).isBefore(dayjs());
                return (
                  <TableRow key={v._id} hover>
                    <TableCell>
                      <Typography fontWeight={700} color="primary.main">{v.code}</Typography>
                    </TableCell>
                    <TableCell>
                      {v.discountPercentage}% (Giảm tối đa {v.maxDiscountAmount.toLocaleString('vi-VN')}₫)
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" fontWeight={600}>
                        {v.usedCount} / {v.usageLimit}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color={isExpired ? 'error' : 'inherit'}>
                        {dayjs(v.expiryDate).format('DD/MM/YYYY')}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip 
                        label={v.isLocked ? "ĐÃ KHÓA" : (isExpired ? "HẾT HẠN" : "HIỆU LỰC")}
                        color={v.isLocked || isExpired ? "error" : "success"}
                        size="small"
                        variant="outlined"
                        sx={{ fontWeight: 700 }}
                      />
                    </TableCell>
                    <TableCell align="right">
                      {!v.isLocked && (
                        <IconButton 
                          color="error" 
                          onClick={() => handleLock(v._id, v.code)} 
                          size="small"
                          title="Khóa Voucher"
                        >
                          <LockIcon fontSize="small" />
                        </IconButton>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 6 }}>
                  <Typography color="text.secondary">Không tìm thấy mã giảm giá nào</Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination control */}
      <AppPagination 
        metadata={data?.pagination} 
        onPageChange={(p) => updateFilters({ page: p })}
        onLimitChange={(l) => updateFilters({ limit: l })}
      />

      {/* Form Modal */}
      <AddVoucherModal 
        open={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
      />
    </Box>
  );
};

export default VoucherManagementPage;