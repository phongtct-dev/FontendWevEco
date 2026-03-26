// src/modules/product/components/SmartFilter.tsx
import React from 'react';
import { Box, Typography, Slider, FormControlLabel, Checkbox, Stack, Button, Paper } from '@mui/material';
import { useProductQuery } from '../hooks/useProductQuery';

export const SmartFilter = () => {
  // Bây giờ updateParams và clearFilters đã tồn tại trong Hook
  const { params, updateParams, clearFilters } = useProductQuery();

  const handlePriceChange = (_event: Event | React.SyntheticEvent, newValue: number | number[]) => {
    const [min, max] = newValue as number[];
    updateParams({ 
      "price[gte]": min, 
      "price[lte]": max 
    });
  };

  return (
    <Paper elevation={0} sx={{ p: 2, borderRadius: 4, border: '1px solid', borderColor: 'divider' }}>
      <Stack spacing={3}>
        <Typography variant="subtitle1" fontWeight={800} color="primary">Bộ lọc nâng cao</Typography>

        <FormControlLabel
          control={
            <Checkbox 
              checked={String(params.isPromotion) === 'true'} 
              onChange={(e) => updateParams({ isPromotion: e.target.checked ? 'true' : undefined })}
            />
          }
          label={<Typography variant="body2" fontWeight={600}>🔥 Đang khuyến mãi</Typography>}
        />

        <Box sx={{ px: 1 }}>
          <Typography variant="body2" fontWeight={600} gutterBottom>Khoảng giá (VNĐ)</Typography>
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

        <Button 
          variant="outlined" 
          color="inherit" 
          fullWidth
          onClick={clearFilters}
          sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 700 }}
        >
          Xóa bộ lọc
        </Button>
      </Stack>
    </Paper>
  );
};