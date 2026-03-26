import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  Box, Typography, Paper, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, Switch, Button, Stack, TextField, MenuItem
} from '@mui/material';
import { Add as AddIcon, Search as SearchIcon } from '@mui/icons-material';

import { adminService } from '../services/adminService';
import AppPagination from '@/components/ui/AppPagination';
import toast from 'react-hot-toast';
import { AddEmployeeModal } from '../components/AddEmployeeModal';
import { useTableFilters } from '@/modules/order/hooks/useTableFilters';


const EmployeeManagementPage: React.FC = () => {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { params, updateFilters } = useTableFilters<{ role: string }>();

  const { data, isLoading } = useQuery({
    queryKey: ['admin-employees', params],
    queryFn: () => adminService.getEmployees(params),
  });

  const { mutate: toggleStatusAction } = useMutation({
    mutationFn: (id: string) => adminService.toggleStatus(id),
    onSuccess: () => {
      toast.success('Cập nhật trạng thái thành công');
      queryClient.invalidateQueries({ queryKey: ['admin-employees'] });
    },
    onError: () => toast.error('Không thể cập nhật trạng thái')
  });

  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5" fontWeight={800}>Quản lý nhân sự</Typography>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />} 
          onClick={() => setIsModalOpen(true)}
          sx={{ borderRadius: 2 }}
        >
          Thêm nhân viên
        </Button>
      </Stack>

      <Paper sx={{ p: 2, mb: 3, borderRadius: 2 }}>
        <Stack direction="row" spacing={2}>
          <TextField
            size="small"
            placeholder="Tìm tên, email..."
            value={params.keyword || ''}
            onChange={(e) => updateFilters({ keyword: e.target.value, page: 1 })}
            slotProps={{ input: { startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} /> } }}
            sx={{ width: 300 }}
          />
          <TextField
            select
            size="small"
            label="Chức vụ"
            value={params.role || 'staff'}
            onChange={(e) => updateFilters({ role: e.target.value, page: 1 })}
            sx={{ width: 200 }}
          >
            <MenuItem value="staff">Nhân viên kho</MenuItem>
            <MenuItem value="shipper">Giao hàng</MenuItem>
          </TextField>
        </Stack>
      </Paper>

      <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
        <Table>
          <TableHead sx={{ bgcolor: 'grey.50' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>Họ tên</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Email</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Chức vụ</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Trạng thái</TableCell>
              <TableCell align="right" sx={{ fontWeight: 700 }}>Hoạt động</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {isLoading ? (
              <TableRow><TableCell colSpan={5} align="center">Đang tải...</TableCell></TableRow>
            ) : (
              data?.data?.map((user) => (
                <TableRow key={user._id} hover>
                  <TableCell sx={{ fontWeight: 600 }}>{user.fullName}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell sx={{ textTransform: 'capitalize' }}>{user.role}</TableCell>
                  <TableCell>
                    <Typography color={user.isBlocked ? 'error' : 'success'} variant="caption" fontWeight={700}>
                      {user.isBlocked ? 'BỊ KHÓA' : 'HOẠT ĐỘNG'}
                    </Typography>
                  </TableCell>
                  <TableCell align="right">
                    <Switch 
                      checked={!user.isBlocked} 
                      onChange={() => toggleStatusAction(user._id)} 
                      color="primary"
                    />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <AppPagination 
        metadata={data?.pagination} 
        onPageChange={(p) => updateFilters({ page: p })}
        onLimitChange={(l) => updateFilters({ limit: l })}
      />

      <AddEmployeeModal open={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </Box>
  );
};

export default EmployeeManagementPage;