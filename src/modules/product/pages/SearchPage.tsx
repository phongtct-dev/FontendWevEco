// src/modules/product/pages/SearchPage.tsx
import React from 'react';
import { Container, Typography, Box, Skeleton, Stack } from '@mui/material';
import Grid from '@mui/material/Grid';
import { useProductQuery } from '../hooks/useProductQuery';
import { useProducts } from '../hooks/useProducts';
import { SmartFilter } from '../components/SmartFilter';
import ProductCard from '@/components/ui/ProductCard';
import SortBar from '../components/ProductFilters';
import { type Product } from '@/types/product';
import AppPagination from '@/components/ui/AppPagination';

const SearchPage: React.FC = () => {
  // 1. Lấy params và hàm update từ URL Hook
  const { params, updateParams } = useProductQuery();
  
  // 2. Lấy data từ Products Hook (Hook này đã tự lấy params từ URL)
  const { 
    products, 
    results, 
    isLoading, 
    isPlaceholderData,
    pagination
  } = useProducts(); 

  return (
    <Box sx={{ bgcolor: '#f8f9fa', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="lg">
        <Stack spacing={1} mb={4}>
          <Typography variant="h5" fontWeight={900}>
            Kết quả tìm kiếm
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {isLoading && !isPlaceholderData 
              ? 'Đang tìm kiếm...' 
              : `Tìm thấy ${results} sản phẩm cho "${params.keyword || 'Tất cả'}"`}
          </Typography>
        </Stack>

        <Grid container spacing={4}>
          {/* Sidebar Filter */}
          <Grid size={{ xs: 12, md: 3 }}>
            <SmartFilter />
          </Grid>

          {/* Main Content */}
          <Grid size={{ xs: 12, md: 9 }}>
            {/* Thanh sắp xếp: Truyền current sort từ URL và hàm update URL */}
            <SortBar 
              currentSort={params.sort as string} 
              onFilterChange={updateParams} 
            />
            
            <Box 
              sx={{ 
                mt: 2, 
                opacity: isPlaceholderData ? 0.6 : 1, 
                transition: 'opacity 0.2s ease-in-out' 
              }}
            >
              <Grid container spacing={2}>
                {/* 3. Handle Loading State */}
                {isLoading && !isPlaceholderData ? (
                  Array.from({ length: 8 }).map((_, index) => (
                    <Grid size={{ xs: 6, sm: 4 }} key={`skeleton-${index}`}>
                      <Skeleton variant="rectangular" height={280} sx={{ borderRadius: 2 }} />
                      <Skeleton width="80%" sx={{ mt: 1 }} />
                      <Skeleton width="40%" />
                    </Grid>
                  ))
                ) : products.length > 0 ? (
                  // 4. Render Product List
                  products.map((product: Product) => (
                    <Grid size={{ xs: 6, sm: 4 }} key={product._id}>
                      <ProductCard product={product} />
                    </Grid>
                  ))
                ) : (
                  // 5. Empty State
                  <Box sx={{ width: '100%', textAlign: 'center', py: 10 }}>
                    <Typography variant="h6" color="text.secondary">
                      Rất tiếc, không tìm thấy sản phẩm nào phù hợp.
                    </Typography>
                  </Box>
                )}
              </Grid>

              {products.length > 0 && (
                <Box sx={{ mt: 6, display: 'flex', justifyContent: 'center' }}>
                  <AppPagination 
                    metadata={pagination} 
                    onPageChange={(p) => updateParams({ page: p })}
                    onLimitChange={(l) => updateParams({ limit: l, page: 1 })}
                    disabled={isLoading || isPlaceholderData}
                  />
                </Box>
              )}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default SearchPage;