import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { productService } from '../services/productService';

export const useProductDetail = () => {
  const { id } = useParams<{ id: string }>();

  return useQuery({
    queryKey: ['product', id],
    queryFn: () => productService.getProductById(id || ''),
    enabled: !!id, // Chỉ gọi khi có id
  });
};