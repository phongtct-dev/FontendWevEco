import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { 
  Box, Typography, Paper, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, Stack, Avatar, Button, TextField, InputAdornment, Chip
} from '@mui/material';
import { Search, AddCircleOutline, ArrowBack } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

import { promotionService } from '../services/promotionService';
import AppPagination from '@/components/ui/AppPagination';
import { useTableFilters } from '@/modules/order/hooks/useTableFilters';
import { UpdatePromotionModal } from '../components/UpdatePromotionModal';
import type { Product } from '@/types/product';

const AddPromotionPage: React.FC = () => {
  const navigate = useNavigate();
  const { params, updateFilters } = useTableFilters();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fetch tất cả sản phẩm trong kho
  const { data, isLoading } = useQuery({
    queryKey: ['available-products-sale', params],
    queryFn: () => promotionService.getAvailableProducts(params),
  });

  const handleOpenModal = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  return (
    <Box>
      <Stack direction="row" spacing={2} alignItems="center" mb={3}>
        <Button startIcon={<ArrowBack />} onClick={() => navigate(-1)}>Quay lại</Button>
        <Typography variant="h5" fontWeight={800}>Chọn sản phẩm thiết lập giảm giá</Typography>
      </Stack>

      <Paper sx={{ p: 2, mb: 3, borderRadius: 2 }}>
        <TextField
          size="small"
          placeholder="Tìm tên sản phẩm cần giảm giá..."
          value={params.keyword || ''}
          onChange={(e) => updateFilters({ keyword: e.target.value, page: 1 })}
          slotProps={{ 
            input: { 
              startAdornment: (
                <InputAdornment position="start">
                  <Search sx={{ color: 'text.secondary' }} />
                </InputAdornment>
              ) 
            } 
          }}
          sx={{ width: 400 }}
        />
      </Paper>

      <TableContainer component={Paper} sx={{ borderRadius: 3, boxShadow: 'none', border: '1px solid #eee' }}>
        <Table>
          <TableHead sx={{ bgcolor: 'grey.50' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>Sản phẩm</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Giá hiện tại</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Kho</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Trạng thái Sale</TableCell>
              <TableCell align="right" sx={{ fontWeight: 700 }}>Thao tác</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 8 }}>
                  <Typography variant="body2" color="text.secondary">Đang tải danh sách sản phẩm...</Typography>
                </TableCell>
              </TableRow>
            ) : data?.data && Array.isArray(data.data) && data.data.length > 0 ? (
              data.data.map((product) => {
                // Trích xuất ảnh an toàn từ Object Image Cloudinary
                const productImage = typeof product.images?.[0] === 'string' 
                  ? product.images[0] 
                  : product.images?.[0]?.url;

                return (
                  <TableRow key={product._id} hover>
                    <TableCell>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar 
                          src={productImage} 
                          variant="rounded" 
                          sx={{ width: 44, height: 44, bgcolor: 'grey.100' }}
                        >
                          {product.name.charAt(0)}
                        </Avatar>
                        <Typography variant="body2" fontWeight={700}>{product.name}</Typography>
                      </Stack>
                    </TableCell>
                    <TableCell>{product.price.toLocaleString('vi-VN')}₫</TableCell>
                    <TableCell>{product.stock}</TableCell>
                    <TableCell>
                      {product.isOnSale ? (
                        <Chip 
                          label={`Đang giảm ${product.discountPercent}%`} 
                          color="error" 
                          size="small" 
                          sx={{ fontWeight: 700 }} 
                        />
                      ) : (
                        <Typography variant="caption" color="text.secondary">Chưa cấu hình</Typography>
                      )}
                    </TableCell>
                    <TableCell align="right">
                      <Button 
                        variant="contained" 
                        size="small" 
                        color={product.isOnSale ? "info" : "primary"}
                        startIcon={<AddCircleOutline />}
                        onClick={() => handleOpenModal(product)}
                        sx={{ borderRadius: 2, textTransform: 'none', px: 2 }}
                      >
                        {product.isOnSale ? 'Sửa mức giảm' : 'Thiết lập Sale'}
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 10 }}>
                  <Typography color="text.secondary">Không tìm thấy sản phẩm nào trong kho</Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Phân trang đồng bộ URL */}
      <AppPagination 
        metadata={data?.pagination} 
        onPageChange={(p) => updateFilters({ page: p })} 
        onLimitChange={(l) => updateFilters({ limit: l })}
      />

      {/* Modal xử lý logic PATCH thiết lập Sale */}
      <UpdatePromotionModal 
        open={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        product={selectedProduct} 
      />
    </Box>
  );
};

export default AddPromotionPage;