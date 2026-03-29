import React from 'react';
import { Box, Stack, Select, MenuItem, FormControl, Typography, type SelectChangeEvent } from '@mui/material';
import type { ProductQueryParams } from '@/types/product';

interface SortBarProps {
  currentSort?: string;
  onFilterChange: (params: Partial<ProductQueryParams>) => void;
}

const SortBar: React.FC<SortBarProps> = ({ onFilterChange, currentSort }) => {
  const handleSortChange = (event: SelectChangeEvent) => {
    onFilterChange({ sort: event.target.value, page: 1 });
  };

  return (
    <Box sx={{ mb: 3 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="body1" fontWeight={700}>
          Hiển thị kết quả
        </Typography>

        <FormControl size="small" sx={{ minWidth: 200 }}>
          <Select
            value={currentSort || '-sold'} 
            onChange={handleSortChange}
            sx={{ borderRadius: 2, bgcolor: 'white', fontWeight: 600 }}
            displayEmpty
          >
            <MenuItem value="-sold">Bán chạy nhất</MenuItem>
            <MenuItem value="price">Giá: Thấp đến Cao</MenuItem>
            <MenuItem value="-price">Giá: Cao đến Thấp</MenuItem>
            <MenuItem value="-createdAt">Hàng mới về</MenuItem>
          </Select>
        </FormControl>
      </Stack>
    </Box>
  );
};

export default SortBar;