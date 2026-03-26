import React, { useState } from 'react';
import { 
  Box, Typography, Button, Paper, Table, TableBody, 
  TableCell, TableContainer, TableHead, TableRow, 
  IconButton, Chip, Stack, CircularProgress 
} from '@mui/material';
import { Add, Edit, Delete } from '@mui/icons-material';
import { useQuery } from '@tanstack/react-query';

// Hooks & Services
import { useProductActions } from '@/modules/product-admin/hooks/useProductActions';
import { productService } from '@/modules/product-admin/services/productService';
import { usePagination } from '@/hooks/usePagination';

// Components
import { ProductFormModal } from '@/modules/product-admin/components/ProductFormModal';
import AppPagination from '@/components/ui/AppPagination';

// Types
import type { Product } from '@/types/product';

const ProductListPage: React.FC = () => {
  // 1. Quản lý phân trang qua URL
  const { paginationParams, setPage, setLimit } = usePagination(10);

  // 2. State quản lý Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // 3. Khởi tạo Actions (Create, Update, Delete)
  const { createProduct, updateProduct, deleteProduct } = useProductActions();

  // 4. Fetch dữ liệu từ Server dựa trên paginationParams
  const { data, isLoading } = useQuery({
    queryKey: ['admin-products', paginationParams],
    queryFn: () => productService.getAdminProducts(paginationParams),
  });

  // --- Handlers ---
  const handleOpenEdit = (product: Product) => {
    setSelectedProduct(product);
    setModalOpen(true);
  };

  const handleOpenAdd = () => {
    setSelectedProduct(null);
    setModalOpen(true);
  };

  const handleSubmit = async (formData: FormData) => {
    if (selectedProduct) {
      await updateProduct({ id: selectedProduct._id, data: formData });
    } else {
      await createProduct(formData);
    }
    setModalOpen(false); // Đóng modal sau khi submit thành công
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
      await deleteProduct(id);
    }
  };

  return (
    <Box>
      {/* Header Section */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5" fontWeight={800}>
          Quản lý sản phẩm
        </Typography>
        <Button 
          variant="contained" 
          startIcon={<Add />} 
          onClick={handleOpenAdd}
          sx={{ borderRadius: 2 }}
        >
          Thêm sản phẩm
        </Button>
      </Stack>

      {/* Table Section */}
      <TableContainer component={Paper} sx={{ borderRadius: 3, boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <Table>
          <TableHead sx={{ bgcolor: '#f8f9fa' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold' }}>Sản phẩm</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Danh mục</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Giá</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Kho</TableCell>
              <TableCell align="right" sx={{ fontWeight: 'bold' }}>Thao tác</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 10 }}>
                  <CircularProgress size={30} />
                  <Typography variant="body2" sx={{ mt: 1 }}>Đang tải dữ liệu...</Typography>
                </TableCell>
              </TableRow>
            ) : (
              data?.products.map((product: Product) => (
                <TableRow key={product._id} hover>
                  <TableCell>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <img 
                        src={product.images[0]?.url} 
                        alt={product.name} 
                        style={{ width: 45, height: 45, borderRadius: 8, objectFit: 'cover' }} 
                      />
                      <Box>
                        <Typography variant="body2" fontWeight={600}>{product.name}</Typography>
                        <Typography variant="caption" color="text.secondary">{product.sku}</Typography>
                      </Box>
                    </Stack>
                  </TableCell>
                  <TableCell>{product.category?.name}</TableCell>
                  <TableCell>{product.price.toLocaleString()}đ</TableCell>
                  <TableCell>
                    <Chip 
                      label={product.stock} 
                      color={product.stock < 10 ? 'warning' : 'default'} 
                      size="small" 
                    />
                  </TableCell>
                  <TableCell align="right">
                    <IconButton color="primary" size="small" onClick={() => handleOpenEdit(product)}>
                      <Edit />
                    </IconButton>
                    <IconButton color="error" size="small" onClick={() => handleDelete(product._id)}>
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            )}

            {!isLoading && data?.products.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 5 }}>
                  Không tìm thấy sản phẩm nào.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination Section */}
      <AppPagination 
        metadata={data?.pagination} 
        onPageChange={setPage}
        onLimitChange={setLimit}
        disabled={isLoading}
      />

      {/* Modal Form Section */}
      <ProductFormModal 
        open={modalOpen} 
        onClose={() => setModalOpen(false)} 
        initialData={selectedProduct}
        onSubmit={handleSubmit}
      />
    </Box>
  );
};

export default ProductListPage;