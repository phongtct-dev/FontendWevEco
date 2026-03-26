import { Card, CardMedia, CardContent, Typography, Box, Rating, Stack } from '@mui/material';
import type { Product } from '@/types/product';
import { Link } from 'react-router-dom';

interface Props {
  product: Product;
}

const ProductCard = ({ product }: Props) => {
  // Safe Image URL
  const imageUrl = product.images?.[0]?.url || 'https://via.placeholder.com/300';

  return (
    <Card 
      component={Link} 
      to={`/home/products/${product._id}`}
      sx={{ 
        textDecoration: 'none', 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column',
        borderRadius: 2,
        transition: '0.3s',
        '&:hover': { boxShadow: 6, transform: 'translateY(-5px)' }
      }}
    >
      <CardMedia
        component="img"
        height="220"
        image={imageUrl}
        alt={product.name}
        sx={{ objectFit: 'cover' }}
      />
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Typography variant="caption" color="primary" fontWeight={700} sx={{ mb: 0.5 }}>
          {product.category?.name || 'Chưa phân loại'}
        </Typography>
        
        <Typography 
          variant="subtitle1" 
          sx={{ 
            fontWeight: 600, 
            lineHeight: 1.3, 
            height: '2.6rem', 
            overflow: 'hidden',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            mb: 1
          }}
        >
          {product.name}
        </Typography>

        <Stack direction="row" spacing={1} alignItems="center" mb={1.5}>
          <Rating value={product.ratingsAverage} readOnly size="small" precision={0.5} />
          <Typography variant="caption" color="text.secondary">
            ({product.ratingsAverage})
          </Typography>
        </Stack>

        <Box sx={{ position: 'relative' }}>
  {/* Badge khuyến mãi góc trái */}
  {product.discountPercent > 0 && (
    <Box sx={{ 
      position: 'absolute', top: -210, left: -5, 
      bgcolor: 'error.main', color: 'white', 
      px: 1, fontWeight: 'bold', borderRadius: '4px', fontSize: '0.75rem' 
    }}>
      TIẾT KIỆM {product.discountPercent}%
    </Box>
  )}
  
  {/* Nhãn "Bán chạy" nếu sold > một mức nào đó (Ví dụ > 5) */}
  {product.sold > 5 && (
    <Box sx={{ 
      position: 'absolute', top: -210, right: -5, 
      bgcolor: '#ff9800', color: 'white', 
      px: 1, fontWeight: 'bold', borderRadius: '4px', fontSize: '0.75rem' 
    }}>
      BÁN CHẠY
    </Box>
  )}
</Box>

        <Box sx={{ mt: 'auto' }}>
          <Typography variant="h6" color="primary.main" fontWeight={800}>
            {product.finalPrice?.toLocaleString()}đ
          </Typography>
          {product.discountPercent > 0 && (
            <Typography variant="caption" sx={{ textDecoration: 'line-through', color: 'text.secondary' }}>
              {product.price.toLocaleString()}đ
            </Typography>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default ProductCard;