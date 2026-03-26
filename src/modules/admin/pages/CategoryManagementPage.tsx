import React, { useState } from 'react';
import { 
  Box, Typography, Button, Paper, Table, TableBody, 
  TableCell, TableContainer, TableHead, TableRow, IconButton, Avatar, Stack, CircularProgress, TextField
} from '@mui/material';
import { Add, Edit, Delete, Search } from '@mui/icons-material';

import { useCategories } from '@/modules/category/hooks/useCategories';
import { useCategoryActions } from '@/modules/category/hooks/useCategoryActions';
import { CategoryFormModal } from '@/modules/category/components/CategoryFormModal';
import AppPagination from '@/components/ui/AppPagination';
import type { Category, CategoryFormValues } from '@/types/category';
import { useTableFilters } from '@/modules/order/hooks/useTableFilters';


const CategoryManagementPage: React.FC = () => {
  // 1. Quản lý bộ lọc từ URL (page, limit, keyword)
  const { params, updateFilters } = useTableFilters();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

  // 2. Fetch dữ liệu dựa trên params sạch
  const { data, isLoading } = useCategories(params);
  
  const { createCategory, updateCategory, deleteCategory } = useCategoryActions();

  const handleOpenModal = (category: Category | null = null) => {
    setSelectedCategory(category);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setSelectedCategory(null);
    setIsModalOpen(false);
  };

  const handleSubmit = async (values: CategoryFormValues) => {
    try {
      const formData = new FormData();
      formData.append('name', values.name);
      formData.append('description', values.description || '');
      if (values.image && values.image[0]) {
        formData.append('image', values.image[0]);
      }

      if (selectedCategory) {
        await updateCategory({ id: selectedCategory._id, data: formData });
      } else {
        await createCategory(formData);
      }
      handleCloseModal();
    } catch (error) {
      console.error("Submit error:", error);
    }
  };

  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={4}>
        <Typography variant="h4" fontWeight={800}>Quản lý danh mục</Typography>
        <Button 
          variant="contained" 
          startIcon={<Add />} 
          onClick={() => handleOpenModal()}
          sx={{ borderRadius: 2, px: 3 }}
        >
          Thêm danh mục
        </Button>
      </Stack>

      {/* Thanh tìm kiếm danh mục */}
      <Paper sx={{ p: 2, mb: 3, borderRadius: 2 }}>
        <TextField
          size="small"
          placeholder="Tìm tên danh mục..."
          value={params.keyword || ''}
          onChange={(e) => updateFilters({ keyword: e.target.value, page: 1 })}
          slotProps={{ input: { startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} /> } }}
          sx={{ width: 350 }}
        />
      </Paper>

      <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
        <Table>
          <TableHead sx={{ bgcolor: 'grey.50' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>Hình ảnh</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Tên danh mục</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Mô tả</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Sản phẩm</TableCell>
              <TableCell align="right" sx={{ fontWeight: 700 }}>Thao tác</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 8 }}>
                  <CircularProgress size={30} />
                </TableCell>
              </TableRow>
            ) : data?.categories && data.categories.length > 0 ? (
              data.categories.map((category: Category) => (
                <TableRow key={category._id} hover>
                  <TableCell>
                    <Avatar src={category.image} variant="rounded" sx={{ width: 48, height: 48 }} />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" fontWeight={700}>{category.name}</Typography>
                    <Typography variant="caption" color="text.secondary">{category.slug}</Typography>
                  </TableCell>
                  <TableCell sx={{ maxWidth: 300 }}>
                    <Typography variant="caption" noWrap sx={{ display: 'block' }}>
                      {category.description || 'Không có mô tả'}
                    </Typography>
                  </TableCell>
                  <TableCell>{category.productCount}</TableCell>
                  <TableCell align="right">
                    <IconButton color="primary" onClick={() => handleOpenModal(category)}>
                      <Edit fontSize="small" />
                    </IconButton>
                    <IconButton color="error" onClick={() => deleteCategory(category._id)}>
                      <Delete fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 8 }}>
                   <Typography color="text.secondary">Không tìm thấy danh mục nào</Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <AppPagination 
  // Dựa vào JSON của bạn: data.pagination chứa thông tin phân trang
  metadata={data?.pagination} 
  onPageChange={(p) => updateFilters({ page: p })}
  onLimitChange={(l) => updateFilters({ limit: l })}
  disabled={isLoading}
/>

      <CategoryFormModal 
        open={isModalOpen}
        onClose={handleCloseModal}
        initialValues={selectedCategory}
        onSubmit={handleSubmit}
      />
    </Box>
  );
};

export default CategoryManagementPage;