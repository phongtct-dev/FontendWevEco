import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  Box, Typography, Paper, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, TextField, MenuItem, Stack, Switch, Avatar, Chip
} from '@mui/material';
import { Search as SearchIcon, } from '@mui/icons-material';
import toast from 'react-hot-toast';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import { adminService } from '../services/adminService';
import AppPagination from '@/components/ui/AppPagination';

import type { Customer } from '@/types/admin';
import { useTableFilters } from '@/modules/order/hooks/useTableFilters';

const CustomerManagementPage: React.FC = () => {
  const queryClient = useQueryClient();
  
  // 1. Bộ lọc đồng bộ URL: Thêm filter theo hạng (rank)
  const { params, updateFilters } = useTableFilters<{ rank: string }>();

  // 2. Lấy danh sách khách hàng (role mặc định là 'user' trong service)
  const { data, isLoading } = useQuery({
    queryKey: ['admin-customers', params],
    queryFn: () => adminService.getCustomers(params),
  });

  // 3. Mutation Khóa/Mở tài khoản
  const { mutate: toggleStatusAction } = useMutation({
    mutationFn: (id: string) => adminService.toggleStatus(id),
    onSuccess: (res) => {
      toast.success(res.message);
      queryClient.invalidateQueries({ queryKey: ['admin-customers'] });
    },
    onError: () => toast.error('Thao tác thất bại')
  });

  // Hàm helper định nghĩa màu sắc cho từng hạng thành viên
  const getRankStyles = (rank: string) => {
    const styles: Record<string, { color: "default" | "primary" | "secondary" | "error" | "info" | "success" | "warning"; label: string }> = {
      'Diamond': { color: 'secondary', label: 'Kim cương' },
      'Gold': { color: 'warning', label: 'Vàng' },
      'Silver': { color: 'info', label: 'Bạc' },
      'Member': { color: 'default', label: 'Thành viên' },
    };
    return styles[rank] || styles['Member'];
  };

  return (
    <Box>
      <Typography variant="h5" fontWeight={800} mb={3}>
        Quản lý khách hàng
      </Typography>

      {/* Thanh công cụ: Tìm kiếm & Lọc hạng */}
      <Paper sx={{ p: 2, mb: 3, borderRadius: 2 }}>
        <Stack direction="row" spacing={2}>
          <TextField
            size="small"
            placeholder="Tìm theo tên, email khách hàng..."
            value={params.keyword || ''}
            onChange={(e) => updateFilters({ keyword: e.target.value, page: 1 })}
            slotProps={{ 
              input: { 
                startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary', fontSize: 20 }} /> 
              } 
            }}
            sx={{ width: 400 }}
          />
          <TextField
            select
            size="small"
            label="Hạng thành viên"
            value={params.rank || ''}
            onChange={(e) => updateFilters({ rank: e.target.value, page: 1 })}
            sx={{ width: 200 }}
          >
            <MenuItem value="">Tất cả hạng</MenuItem>
            <MenuItem value="Member">Thành viên (Member)</MenuItem>
            <MenuItem value="Silver">Hạng Bạc (Silver)</MenuItem>
            <MenuItem value="Gold">Hạng Vàng (Gold)</MenuItem>
            <MenuItem value="Diamond">Hạng Kim cương (Diamond)</MenuItem>
          </TextField>
        </Stack>
      </Paper>

      {/* Bảng dữ liệu */}
      <TableContainer component={Paper} sx={{ borderRadius: 3, border: '1px solid', borderColor: 'divider', boxShadow: 'none' }}>
        <Table>
          <TableHead sx={{ bgcolor: 'grey.50' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>Khách hàng</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Hạng</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Tổng chi tiêu</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Ngày đăng ký</TableCell>
              <TableCell align="right" sx={{ fontWeight: 700 }}>Trạng thái (Hoạt động)</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {isLoading ? (
              <TableRow><TableCell colSpan={5} align="center" sx={{ py: 6 }}>Đang tải danh sách khách hàng...</TableCell></TableRow>
            ) : data?.data && data.data.length > 0 ? (
              data.data.map((customer: Customer) => {
                const rankInfo = getRankStyles(customer.rank);
                return (
                  <TableRow key={customer._id} hover>
                    <TableCell>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar src={customer.avatar} sx={{ width: 40, height: 40 }}>
                          {customer.fullName.charAt(0)}
                        </Avatar>
                        <Box>
                          <Typography variant="body2" fontWeight={700}>{customer.fullName}</Typography>
                          <Typography variant="caption" color="text.secondary">{customer.email}</Typography>
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Chip 
                        icon={<EmojiEventsIcon style={{ fontSize: 16 }} />}
                        label={rankInfo.label} 
                        color={rankInfo.color} 
                        size="small" 
                        variant="outlined" 
                        sx={{ fontWeight: 600 }}
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" fontWeight={600} color="primary.main">
                        {customer.totalSpent.toLocaleString('vi-VN')}₫
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="caption">
                        {new Date(customer.createdAt).toLocaleDateString('vi-VN')}
                      </Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Stack direction="row" spacing={1} alignItems="center" justifyContent="flex-end">
                        <Typography variant="caption" color={customer.isActive ? 'success.main' : 'error.main'} fontWeight={700}>
                          {customer.isActive ? 'ACTIVE' : 'BLOCKED'}
                        </Typography>
                        <Switch 
                          checked={customer.isActive} 
                          onChange={() => toggleStatusAction(customer._id)}
                          size="small"
                        />
                      </Stack>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 6 }}>
                  <Typography color="text.secondary">Không tìm thấy khách hàng nào khớp với bộ lọc</Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Phân trang - Tự động hiển thị dựa trên 'result' từ Backend */}
      <AppPagination 
        metadata={data?.pagination} 
        onPageChange={(p) => updateFilters({ page: p })}
        onLimitChange={(l) => updateFilters({ limit: l })}
      />
    </Box>
  );
};

export default CustomerManagementPage;