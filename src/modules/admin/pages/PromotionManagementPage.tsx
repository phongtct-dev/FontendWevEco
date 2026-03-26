import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  Box, Typography, Paper, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, Stack, Avatar, Chip, IconButton, Tooltip, Button 
} from '@mui/material';
import { DeleteForever, Update, LocalOffer, Add as AddIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';
import toast from 'react-hot-toast';

import { promotionService } from '../services/promotionService';
import AppPagination from '@/components/ui/AppPagination';
import { useTableFilters } from '@/modules/order/hooks/useTableFilters';
import { UpdatePromotionModal } from '../components/UpdatePromotionModal';

// Import types
import type { Product } from '@/types/product';

const PromotionManagementPage: React.FC = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { params, updateFilters } = useTableFilters();

  // State quản lý Modal cập nhật nhanh
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);

  // 1. Fetch danh sách sản phẩm đang có cấu hình Sale (isOnSale: true)
  const { data, isLoading } = useQuery({
    queryKey: ['admin-promotions', params],
    queryFn: () => promotionService.getAllPromotions(params),
  });

  // 2. Mutation dừng khuyến mãi sớm cho sản phẩm
  const { mutate: stopSale } = useMutation({
    mutationFn: (id: string) => promotionService.stopPromotion(id),
    onSuccess: () => {
      toast.success('Đã kết thúc khuyến mãi sớm thành công');
      queryClient.invalidateQueries({ queryKey: ['admin-promotions'] });
    },
    onError: () => toast.error('Không thể dừng khuyến mãi, vui lòng thử lại')
  });

  const handleOpenUpdate = (product: Product) => {
    setSelectedProduct(product);
    setIsUpdateModalOpen(true);
  };

  const handleStopPromotion = (id: string, name: string) => {
    if (window.confirm(`Bạn có chắc muốn dừng khuyến mãi cho sản phẩm: ${name}?`)) {
      stopSale(id);
    }
  };

  return (
    <Box>
      {/* Header: Tiêu đề và Nút điều hướng sang trang Chọn sản phẩm */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
        <Stack direction="row" spacing={1} alignItems="center">
          <LocalOffer color="primary" />
          <Typography variant="h5" fontWeight={800}>Chiến dịch giảm giá sản phẩm</Typography>
        </Stack>
        
        <Button 
          variant="contained" 
          startIcon={<AddIcon />} 
          onClick={() => navigate('/admin/promotions/add')}
          sx={{ borderRadius: 2, px: 3, fontWeight: 700 }}
        >
          Thiết lập Sale mới
        </Button>
      </Stack>

      <TableContainer component={Paper} sx={{ borderRadius: 3, border: '1px solid #eee', boxShadow: 'none' }}>
        <Table>
          <TableHead sx={{ bgcolor: 'grey.50' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>Sản phẩm</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Giá gốc</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Giảm (%)</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Thời gian diễn ra</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Trạng thái</TableCell>
              <TableCell align="right" sx={{ fontWeight: 700 }}>Thao tác</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 8 }}>
                  <Typography variant="body2" color="text.secondary">Đang tải dữ liệu khuyến mãi...</Typography>
                </TableCell>
              </TableRow>
            ) : data?.data && data.data.length > 0 ? (
              data.data.map((product: Product) => {
                const now = dayjs();
                const start = dayjs(product.discountStart);
                const end = dayjs(product.discountEnd);
                
                let statusLabel = "Đang diễn ra";
                let statusColor: "success" | "warning" | "error" = "success";

                if (now.isBefore(start)) {
                  statusLabel = "Chưa bắt đầu";
                  statusColor = "warning";
                } else if (now.isAfter(end)) {
                  statusLabel = "Đã hết hạn";
                  statusColor = "error";
                }

                // Trích xuất URL ảnh an toàn từ mảng (xử lý cả string và object)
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
                          sx={{ width: 44, height: 44, border: '1px solid #f0f0f0' }}
                        >
                          {product.name.charAt(0)}
                        </Avatar>
                        <Box overflow="hidden">
                          <Typography variant="body2" fontWeight={700} noWrap sx={{ maxWidth: 220 }}>
                            {product.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">Mã: {product._id.slice(-6).toUpperCase()}</Typography>
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>{product.price.toLocaleString('vi-VN')}₫</TableCell>
                    <TableCell>
                      <Chip 
                        label={`-${product.discountPercent}%`} 
                        size="small" 
                        color="error" 
                        sx={{ fontWeight: 800, borderRadius: 1 }} 
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="caption" display="block">
                        Từ: {start.format('DD/MM/YYYY')}
                      </Typography>
                      <Typography variant="caption" display="block" color="error.main" fontWeight={600}>
                        Đến: {end.format('DD/MM/YYYY')}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip label={statusLabel} color={statusColor} size="small" variant="outlined" sx={{ fontWeight: 600 }} />
                    </TableCell>
                    <TableCell align="right">
                      <Stack direction="row" spacing={1} justifyContent="flex-end">
                        <Tooltip title="Cập nhật khuyến mãi">
                          <IconButton size="small" color="info" onClick={() => handleOpenUpdate(product)}>
                            <Update fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Dừng khuyến mãi ngay lập tức">
                          <IconButton 
                            size="small" 
                            color="error" 
                            onClick={() => handleStopPromotion(product._id, product.name)}
                          >
                            <DeleteForever fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Stack>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 10 }}>
                  <Box sx={{ opacity: 0.5, mb: 1 }}>
                    <LocalOffer sx={{ fontSize: 40 }} />
                  </Box>
                  <Typography color="text.secondary" fontWeight={500}>
                    Chưa có sản phẩm nào được thiết lập giảm giá
                  </Typography>
                  <Typography variant="caption" color="text.disabled">
                    Nhấn nút "Thiết lập Sale mới" để bắt đầu chiến dịch
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Điều khiển phân trang */}
      <AppPagination 
        metadata={data?.pagination} 
        onPageChange={(p) => updateFilters({ page: p })} 
        onLimitChange={(l) => updateFilters({ limit: l })} 
      />

      {/* Modal cập nhật nhanh thông tin Sale */}
      <UpdatePromotionModal 
        open={isUpdateModalOpen}
        onClose={() => setIsUpdateModalOpen(false)}
        product={selectedProduct}
      />
    </Box>
  );
};

export default PromotionManagementPage;