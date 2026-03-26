import React from 'react';
import { Box, Stack, Select, MenuItem, FormControl, InputLabel, Typography, type SelectChangeEvent } from '@mui/material';
import type { ProductQueryParams } from '@/types/product';

interface SortBarProps {
  // Chúng ta chỉ cần params để biết hiện tại đang sort theo gì
  currentSort?: string;
  onFilterChange: (params: Partial<ProductQueryParams>) => void;
}

const SortBar: React.FC<SortBarProps> = ({ onFilterChange, currentSort }) => {
  const handleSortChange = (event: SelectChangeEvent) => {
    onFilterChange({ sort: event.target.value });
  };

  return (
    <Box sx={{ mb: 3 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="body2" color="text.secondary" fontWeight={500}>
          Sắp xếp theo nhu cầu của bạn
        </Typography>

        <FormControl size="small" sx={{ minWidth: 180 }}>
          <InputLabel id="sort-select-label">Sắp xếp</InputLabel>
          <Select
            labelId="sort-select-label"
            label="Sắp xếp"
            // Đồng bộ trực tiếp với URL, mặc định là mới nhất
            value={currentSort || '-createdAt'} 
            onChange={handleSortChange}
            sx={{ borderRadius: 2, bgcolor: 'white' }}
          >
            <MenuItem value="-createdAt">Mới nhất</MenuItem>
            <MenuItem value="price">Giá: Thấp đến Cao</MenuItem>
            <MenuItem value="-price">Giá: Cao đến Thấp</MenuItem>
            <MenuItem value="-sold">Bán chạy nhất</MenuItem>
          </Select>
        </FormControl>
      </Stack>
    </Box>
  );
};

export default SortBar;