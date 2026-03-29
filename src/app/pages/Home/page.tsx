import React from 'react';
import { 
  Container, 
  Box, 
  Typography, 
  Skeleton, 
  Stack, 
  Button
} from '@mui/material';
import Grid from '@mui/material/Grid';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { FlashOn, LocalFireDepartment, NewReleases, ArrowForwardIos } from '@mui/icons-material';

import BannerSlider from '@/modules/home/components/BannerSlider';
import CategoryList from '@/modules/category/components/CategoryList';
import ProductCard from '@/components/ui/ProductCard';

import { productService } from '@/modules/product/services/productService';
import type { Product, ProductQueryParams } from '@/types/product';

// =====================================================================
// 1. SUB-COMPONENT: Đóng gói logic render 1 cụm sản phẩm (DRY Principle)
// =====================================================================
interface ProductSectionProps {
  title: string;
  icon?: React.ReactNode;
  queryParams: ProductQueryParams;
  viewMoreLink: string;
  headerBg?: string;
  headerColor?: string;
}

const ProductSection: React.FC<ProductSectionProps> = ({ 
  title, icon, queryParams, viewMoreLink, headerBg, headerColor 
}) => {
  // Gọi API độc lập cho từng section
  const { data, isLoading } = useQuery({
    queryKey: ['home-products', queryParams],
    queryFn: () => productService.getProducts(queryParams),
    staleTime: 1000 * 60 * 5, // Cache 5 phút
  });

  // Dữ liệu từ API Backend (Dựa theo interface ProductListResponse)
  const products = data?.data?.products || [];

  // Nếu không có sản phẩm và không loading thì ẩn luôn cụm này
  if (!isLoading && products.length === 0) return null;

  return (
    <Box sx={{ mb: 6, bgcolor: 'white', borderRadius: 3, overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
      {/* Header Cụm */}
      <Stack 
        direction="row" 
        justifyContent="space-between" 
        alignItems="center" 
        sx={{ 
          p: 2.5, 
          bgcolor: headerBg || 'transparent', 
          color: headerColor || 'text.primary',
          borderBottom: headerBg ? 'none' : '1px solid #f0f0f0'
        }}
      >
        <Stack direction="row" spacing={1} alignItems="center">
          {icon}
          <Typography variant="h5" fontWeight={800} sx={{ textTransform: 'uppercase', letterSpacing: '-0.5px' }}>
            {title}
          </Typography>
        </Stack>
        <Button 
          component={RouterLink} 
          to={viewMoreLink} 
          endIcon={<ArrowForwardIos sx={{ fontSize: 12 }} />}
          sx={{ color: headerColor || 'primary.main', fontWeight: 700 }}
        >
          Xem tất cả
        </Button>
      </Stack>

      {/* Danh sách sản phẩm */}
      <Box sx={{ p: 3 }}>
        <Grid container spacing={2}>
          {isLoading ? (
            <LoadingSkeletons />
          ) : (
            products.map((product: Product) => (
              <Grid size={{ xs: 6, sm: 4, md: 3 }} key={product._id}>
                <ProductCard product={product} />
              </Grid>
            ))
          )}
        </Grid>
      </Box>
    </Box>
  );
};

// =====================================================================
// 2. MAIN COMPONENT: Ghép nối trang Home
// =====================================================================
const HomePage: React.FC = () => {
  const navigate = useNavigate();

  // Chuyển thẳng sang trang Catalog (SearchPage) kèm filter danh mục
  const handleCategorySelect = (categoryId: string) => {
    if (categoryId) {
      navigate(`/home/search?category=${categoryId}`);
    } else {
      navigate(`/home/search`);
    }
  };

  return (
    <Box sx={{ bgcolor: '#f4f6f8', pb: 8, minHeight: '100vh' }}>
      <Container maxWidth="lg" sx={{ pt: 3 }}>
        
        {/* Banner Section */}
        <Box sx={{ mb: 2 }}>
          <BannerSlider />
        </Box>
        
        {/* Category Navigation */}
        <Box sx={{ 
          bgcolor: 'white', 
          borderRadius: 3, 
          px: 3, 
          mb: 5, 
          mt: 3, 
          boxShadow: '0 2px 10px rgba(0,0,0,0.03)' 
        }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" pt={2.5} pb={1}>
            <Typography variant="h6" fontWeight={800}>Khám phá danh mục</Typography>
          </Stack>
          <CategoryList 
            activeId="" 
            onSelect={handleCategorySelect} 
          />
        </Box>

        {/* 1. CỤM GIÁ SỐC (Khuyến mãi) - Nổi bật với màu đỏ */}
        <ProductSection 
          title="Giá sốc mỗi ngày"
          icon={<FlashOn fontSize="large" />}
          queryParams={{ isPromotion: true, limit: 12, sort: '-discountPercent' }}
          viewMoreLink="/home/search?isPromotion=true"
          headerBg="error.main"
          headerColor="white"
        />

        {/* 2. CỤM BÁN CHẠY NHẤT */}
        <ProductSection 
          title="Bán chạy nhất"
          icon={<LocalFireDepartment fontSize="large" color="warning" />}
          queryParams={{ sort: '-sold', limit: 12 }}
          viewMoreLink="/home/search?sort=-sold"
        />

        {/* 3. CỤM SẢN PHẨM MỚI NHẤT */}
        <ProductSection 
          title="Sản phẩm mới nhất"
          icon={<NewReleases fontSize="large" color="info" />}
          queryParams={{ sort: '-createdAt', limit: 12 }}
          viewMoreLink="/home/search?sort=-createdAt"
        />

      </Container>
    </Box>
  );
};

// =====================================================================
// 3. UI HELPERS
// =====================================================================
const LoadingSkeletons: React.FC = () => (
  <>
    {Array.from({ length: 12 }).map((_, index) => (
      <Grid size={{ xs: 6, sm: 4, md: 3 }} key={`skeleton-${index}`}>
        <Box sx={{ bgcolor: 'white', p: 1, borderRadius: 2 }}>
          <Skeleton variant="rectangular" height={200} sx={{ borderRadius: 2 }} />
          <Skeleton variant="text" sx={{ mt: 2, height: 28 }} />
          <Skeleton variant="text" width="60%" />
          <Skeleton variant="text" width="40%" height={32} sx={{ mt: 1 }} />
        </Box>
      </Grid>
    ))}
  </>
);

export default HomePage;