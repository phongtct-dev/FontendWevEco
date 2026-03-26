import React from 'react';
import { Container, Box, Typography, Divider, Button, Stack, Skeleton, Chip, Paper } from '@mui/material';
import Grid from '@mui/material/Grid'; 
import { useProductDetail } from '../hooks/useProductDetail';
import ProductImageGallery from '../components/ProductImageGallery';
import { AddShoppingCart, FlashOn, ErrorOutline, VerifiedUser, LocalShipping, Loop } from '@mui/icons-material';
import { useCart } from '@/modules/cart/hooks/useCart';
import { useAuthStore } from '@/store/useAuthStore';
import { useNavigate } from 'react-router-dom';
import ReviewList from '@/modules/review/components/ReviewList';
import ReviewForm from '@/modules/review/components/ReviewForm';


const ProductDetailPage = () => {
  const { data: product, isLoading, isError } = useProductDetail();
  const { addToCart, isAdding } = useCart();
  const { isAuthenticated } = useAuthStore();
  const navigate = useNavigate();

  if (isLoading) return <LoadingSkeleton />;
  if (isError || !product) {
    return (
      <Box sx={{ py: 10, textAlign: 'center' }}>
        <Typography variant="h6" color="text.secondary">Sản phẩm không tồn tại hoặc đã bị xóa.</Typography>
      </Box>
    );
  }

  const isOutOfStock = product.stock <= 0;
  const hasPromotion = product.isPromotionActive && product.discountPercent > 0;

  const handleAddToCart = () => {
    if (product) {
    // Hook useCart xử lý: Nếu chưa login -> lưu localStorage Nếu đã login -> gọi API
    addToCart({ product, quantity: 1 });
  }
  
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Grid container spacing={5}>
        <Grid size={{ xs: 12, md: 6 }}>
          <ProductImageGallery images={product.images} />
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="overline" color="primary" fontWeight={700}>
              Thương hiệu: {product.brand} | SKU: {product.sku}
            </Typography>
            <Chip 
              label={isOutOfStock ? "Hết hàng" : "Còn hàng"} 
              color={isOutOfStock ? "error" : "success"} 
              size="small"
              icon={isOutOfStock ? <ErrorOutline /> : undefined}
            />
          </Stack>
          
          <Typography variant="h4" fontWeight={800} sx={{ mt: 1, mb: 2 }}>
            {product.name}
          </Typography>

          <Paper elevation={0} sx={{ bgcolor: '#fff5f5', p: 3, borderRadius: 2, border: '1px solid #ff000022', mb: 3 }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Typography variant="h3" color="error.main" fontWeight={900}>
                {product.finalPrice?.toLocaleString()}đ
              </Typography>
              
              {hasPromotion && (
                <Stack direction="column">
                  <Typography variant="body1" sx={{ textDecoration: 'line-through', color: 'text.secondary' }}>
                    {product.price?.toLocaleString()}đ
                  </Typography>
                  <Typography variant="caption" sx={{ bgcolor: 'error.main', color: 'white', px: 1, borderRadius: 0.5, fontWeight: 700 }}>
                    -{product.discountPercent}%
                  </Typography>
                </Stack>
              )}
            </Stack>
          </Paper>

          <Typography variant="body1" sx={{ mb: 4, color: 'text.secondary' }}>
            Đơn vị tính: <strong>{product.unit}</strong> | 
            Tồn kho: <strong style={{ color: isOutOfStock ? 'red' : 'green' }}>{product.stock}</strong>
          </Typography>

          <Stack direction="row" spacing={2} sx={{ mb: 4 }}>
            <Button 
              variant="outlined" 
              fullWidth 
              disabled={isOutOfStock || isAdding}
              startIcon={<AddShoppingCart />}
              onClick={handleAddToCart}
              sx={{ height: 56, borderWidth: 2, fontWeight: 700, borderRadius: 2 }}
            >
              {isAdding ? 'Đang thêm...' : (isOutOfStock ? 'Ngừng kinh doanh' : 'Thêm vào giỏ')}
            </Button>
            
            <Button 
              variant="contained" 
              fullWidth 
              disabled={isOutOfStock || isAdding}
              startIcon={<FlashOn />}
              onClick={() => {
                handleAddToCart();
                // Chỉ chuyển trang nếu đã login, logic handleAddToCart đã lo phần navigate login
                if(isAuthenticated) navigate('/cart');
              }}
              sx={{ height: 56, fontWeight: 700, bgcolor: 'error.main', borderRadius: 2 }}
            >
              Mua ngay
            </Button>
          </Stack>

          <Divider sx={{ mb: 3 }} />

          <Grid container spacing={2}>
            <PolicyItem icon={<VerifiedUser color="primary" />} text="Cam kết 100% sạch" />
            <PolicyItem icon={<LocalShipping color="primary" />} text="Giao hàng siêu tốc" />
            <PolicyItem icon={<Loop color="primary" />} text="Đổi trả trong 24h" />
          </Grid>
        </Grid>
      </Grid>

      <Box sx={{ mt: 8 }}>
        <Typography variant="h5" fontWeight={800} gutterBottom sx={{ borderLeft: '4px solid', borderColor: 'primary.main', pl: 2 }}>
          Mô tả sản phẩm
        </Typography>
        <Paper elevation={0} sx={{ p: 3, bgcolor: 'grey.50', borderRadius: 2, mt: 2 }}>
          <Typography variant="body1" sx={{ whiteSpace: 'pre-line', color: 'text.secondary', lineHeight: 1.8 }}>
            {product.description || "Sản phẩm hiện chưa có mô tả chi tiết từ nhà cung cấp."}
          </Typography>
        </Paper>
      </Box>

           <Box sx={{ mt: 8 }}>
  <Typography variant="h5" fontWeight={800} gutterBottom sx={{ borderLeft: '4px solid', borderColor: 'primary.main', pl: 2 }}>
    Đánh giá từ khách hàng
  </Typography>
  
  {/* Hiển thị form đánh giá nếu đã login (Logic backend sẽ check thêm việc mua hàng) */}
  {isAuthenticated && <ReviewForm productId={product._id} />}

  <ReviewList productId={product._id} />
</Box> 

    </Container>
  );
};

const PolicyItem = ({ icon, text }: { icon: React.ReactNode, text: string }) => (
  <Grid size={{ xs: 4 }}>
    <Stack alignItems="center" spacing={0.5}>
      {icon}
      <Typography variant="caption" fontWeight={600} textAlign="center">{text}</Typography>
    </Stack>
  </Grid>
);

const LoadingSkeleton = () => (
  <Container maxWidth="lg" sx={{ py: 4 }}>
    <Grid container spacing={5}>
      <Grid size={{ xs: 12, md: 6 }}><Skeleton variant="rectangular" height={450} sx={{ borderRadius: 3 }} /></Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <Skeleton width="30%" height={30} />
        <Skeleton width="90%" height={60} />
        <Skeleton variant="rectangular" height={100} sx={{ my: 3, borderRadius: 2 }} />
      </Grid>
    </Grid>
  </Container>
);

export default ProductDetailPage;