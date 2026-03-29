// src/modules/product/components/SmartFilter.tsx
import React from 'react';
import { 
  Box, Typography, Slider, FormControlLabel, Checkbox, 
  Stack, Button, Paper, RadioGroup, Radio, Divider 
} from '@mui/material';
import { useProductQuery } from '../hooks/useProductQuery';
import { useCategories } from '@/modules/category/hooks/useCategories';
import { Star } from '@mui/icons-material';
import type { Category } from '@/types/category';

export const SmartFilter = () => {
  const { params, updateParams, clearFilters } = useProductQuery();
  // Fetch danh mục để render bộ lọc
  const { data: categoryData } = useCategories({});

  const handlePriceChange = (_event: Event | React.SyntheticEvent, newValue: number | number[]) => {
    const [min, max] = newValue as number[];
    updateParams({ "price[gte]": min, "price[lte]": max, page: 1 });
  };

  return (
    <Paper elevation={0} sx={{ p: 3, borderRadius: 4, border: '1px solid', borderColor: 'divider' }}>
      <Stack spacing={3}>
        <Typography variant="h6" fontWeight={800}>Bộ lọc sản phẩm</Typography>

        {/* Lọc Khuyến mãi */}
        <FormControlLabel
          control={
            <Checkbox 
              checked={String(params.isPromotion) === 'true'} 
              onChange={(e) => updateParams({ isPromotion: e.target.checked ? 'true' : undefined, page: 1 })}
              color="error"
            />
          }
          label={<Typography variant="body2" fontWeight={700} color="error">🔥 Đang giảm giá</Typography>}
        />
        
        <Divider />

        {/* Lọc Danh mục */}
        <Box>
          <Typography variant="subtitle2" fontWeight={700} gutterBottom>Danh mục</Typography>
          <RadioGroup 
            value={params.category || ''} 
            onChange={(e) => updateParams({ category: e.target.value, page: 1 })}
          >
            <FormControlLabel 
              value="" 
              control={<Radio size="small" />} 
              label={<Typography variant="body2">Tất cả danh mục</Typography>} 
            />
            {categoryData?.categories?.map((cat: Category) => (
              <FormControlLabel 
                key={cat._id}
                value={cat._id} 
                control={<Radio size="small" />} 
                label={<Typography variant="body2">{cat.name}</Typography>} 
              />
            ))}
          </RadioGroup>
        </Box>

        <Divider />

        {/* Lọc Khoảng giá */}
        <Box sx={{ px: 1 }}>
          <Typography variant="subtitle2" fontWeight={700} gutterBottom>Khoảng giá (VNĐ)</Typography>
          <Slider
            value={[Number(params["price[gte]"]) || 0, Number(params["price[lte]"]) || 50000000]}
            onChangeCommitted={handlePriceChange}
            valueLabelDisplay="auto"
            min={0}
            max={50000000}
            step={500000}
            sx={{ color: 'primary.main' }}
          />
        </Box>

        <Divider />

        {/* Lọc Đánh giá */}
        <Box>
          <Typography variant="subtitle2" fontWeight={700} gutterBottom>Đánh giá</Typography>
          <RadioGroup 
            value={params["ratingsAverage[gte]"] || ''} 
            onChange={(e) => updateParams({ "ratingsAverage[gte]": e.target.value, page: 1 })}
          >
            {[5, 4, 3].map((star) => (
              <FormControlLabel 
                key={star}
                value={String(star)} 
                control={<Radio size="small" />} 
                label={
                  <Stack direction="row" alignItems="center">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} sx={{ fontSize: 16, color: i < star ? '#faaf00' : '#e0e0e0' }} />
                    ))}
                    <Typography variant="body2" sx={{ ml: 1 }}>từ {star} sao</Typography>
                  </Stack>
                } 
              />
            ))}
          </RadioGroup>
        </Box>

        <Button 
          variant="outlined" 
          color="inherit" 
          fullWidth
          onClick={clearFilters}
          sx={{ borderRadius: 2, fontWeight: 700 }}
        >
          Xóa tất cả lọc
        </Button>
      </Stack>
    </Paper>
  );
};