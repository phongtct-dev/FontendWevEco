import React from 'react';
import { 
  Container, 
  Box, 
  Typography, 
  Skeleton, 
  Stack, 
  Divider,
  Grid as Grid 
} from '@mui/material';

import BannerSlider from '@/modules/home/components/BannerSlider';
import SortBar from '@/modules/product/components/ProductFilters'; 
import { useProducts } from '@/modules/product/hooks/useProducts';
import ProductCard from '@/components/ui/ProductCard';
import CategoryList from '@/modules/category/components/CategoryList';
import type { Product } from '@/types/product';

const HomePage: React.FC = () => {
  const { products, isLoading, updateParams, params, results } = useProducts();

  const handleCategorySelect = (categoryId: string) => {
    updateParams({ category: categoryId || undefined, page: 1 });
  };

  return (
    <Box sx={{ bgcolor: '#f8f9fa', pb: 8, minHeight: '100vh' }}>
      <Container maxWidth="lg" sx={{ pt: 2 }}>
        
        {/* Banner Section */}
        <Box sx={{ mb: 2 }}>
          <BannerSlider />
        </Box>
        
        {/* Category Navigation */}
        <Box sx={{ 
          bgcolor: 'white', 
          borderRadius: 4, 
          px: 3, 
          mb: 4, 
          mt: 3, 
          boxShadow: '0 2px 10px rgba(0,0,0,0.05)' 
        }}>
          <CategoryList 
            activeId={params.category as string} 
            onSelect={handleCategorySelect} 
          />
        </Box>

        {/* Product Section */}
        <Box sx={{ mt: 4 }}>
          <Stack 
            direction="row" 
            justifyContent="space-between" 
            alignItems="flex-end" 
            sx={{ mb: 3 }}
          >
            <Box>
              <Typography variant="h5" fontWeight={900} color="text.primary">
                Sản phẩm dành cho bạn
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Tìm thấy <b>{results || 0}</b> sản phẩm phù hợp
              </Typography>
            </Box>

            <SortBar 
              currentSort={params.sort as string}
              onFilterChange={updateParams} 
            />
          </Stack>

          <Divider sx={{ mb: 4 }} />

          {/* FIX: Sử dụng Grid2 container và item chuẩn xác */}
          <Grid container spacing={2}>
            {isLoading ? (
              <LoadingSkeletons />
            ) : products && products.length > 0 ? (
              products.map((product: Product) => (
                <Grid size={{ xs: 6, sm: 4, md: 3 }} key={product._id}>
                  <ProductCard product={product} />
                </Grid>
              ))
            ) : (
              <EmptyState />
            )}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

// --- Sub-components (Tách biệt logic hiển thị) ---

const LoadingSkeletons: React.FC = () => (
  <>
    {Array.from({ length: 8 }).map((_, index) => (
      <Grid size={{ xs: 6, sm: 4, md: 3 }} key={`skeleton-${index}`}>
        <Box sx={{ bgcolor: 'white', p: 2, borderRadius: 2 }}>
          <Skeleton variant="rectangular" height={220} sx={{ borderRadius: 2 }} />
          <Skeleton variant="text" sx={{ mt: 2, height: 28 }} />
          <Skeleton variant="text" width="60%" />
          <Skeleton variant="text" width="40%" height={32} sx={{ mt: 1 }} />
        </Box>
      </Grid>
    ))}
  </>
);

const EmptyState: React.FC = () => (
  <Grid size={12}>
    <Box sx={{ 
      textAlign: 'center', 
      py: 12, 
      bgcolor: 'white', 
      borderRadius: 4,
      border: '2px dashed #e0e0e0'
    }}>
      <Typography variant="h6" color="text.secondary" fontWeight={600}>
        Rất tiếc, hiện tại không tìm thấy sản phẩm nào.
      </Typography>
      <Typography variant="body2" color="text.disabled">
        Vui lòng chọn danh mục khác hoặc xóa bộ lọc.
      </Typography>
    </Box>
  </Grid>
);

export default HomePage;