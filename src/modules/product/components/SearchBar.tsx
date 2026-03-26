// src/modules/product/components/SearchBar.tsx
import React, { useState, useEffect, useRef } from 'react';
import { TextField, InputAdornment } from '@mui/material';
import { Search } from '@mui/icons-material';
import { useProductQuery } from '../hooks/useProductQuery';

export const SearchBar = () => {
  const { params, updateParams } = useProductQuery();
  const [searchTerm, setSearchTerm] = useState(params.keyword || '');
  const isFirstRender = useRef(true); // Dùng ref để chặn lần render đầu

  useEffect(() => {
    // Nếu là lần đầu render và searchTerm rỗng thì không làm gì cả
    if (isFirstRender.current) {
      isFirstRender.current = false;
      if (!searchTerm) return; 
    }

    const delayDebounceFn = setTimeout(() => {
      // Chỉ redirect sang /search nếu người dùng thực sự nhập từ khóa
      const shouldRedirect = searchTerm.trim().length > 0;
      updateParams({ keyword: searchTerm }, shouldRedirect);
    }, 600);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  return (
    <TextField
      fullWidth
      placeholder="Tìm sản phẩm (Tivi, Tủ lạnh...)"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      variant="outlined"
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <Search color="primary" />
            </InputAdornment>
          ),
          sx: { borderRadius: 3, bgcolor: 'white' }
        },
      }}
    />
  );
};