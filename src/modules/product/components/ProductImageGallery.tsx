///Hiển thị mảng images
import React, { useState } from 'react';
import { Box, Stack } from '@mui/material';
import type { ProductImage } from '@/types/product';

interface Props {
  images: ProductImage[];
}

const ProductImageGallery = ({ images }: Props) => {
  const [activeImg, setActiveImg] = useState(images[0]?.url);

  return (
    <Box>
      <Box 
        component="img" 
        src={activeImg || '/placeholder.png'} 
        sx={{ width: '100%', borderRadius: 3, border: '1px solid', borderColor: 'divider' }} 
      />
      <Stack direction="row" spacing={2} sx={{ mt: 2, overflowX: 'auto' }}>
        {images.map((img) => (
          <Box
            key={img._id}
            component="img"
            src={img.url}
            onClick={() => setActiveImg(img.url)}
            sx={{ 
              width: 80, height: 80, borderRadius: 1, cursor: 'pointer',
              border: activeImg === img.url ? '2px solid' : '1px solid',
              borderColor: activeImg === img.url ? 'primary.main' : 'divider'
            }}
          />
        ))}
      </Stack>
    </Box>
  );
};

export default ProductImageGallery;