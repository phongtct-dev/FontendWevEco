// src/modules/product/hooks/useProducts.ts
import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { productService } from '../services/productService';
import { useProductQuery } from './useProductQuery';
import type { Product, ProductListResponse, ProductQueryParams } from '@/types/product';

// Định nghĩa interface cho return của Hook
interface UseProductsReturn {
  products: Product[];
  results: number;
  isLoading: boolean;
  isPlaceholderData: boolean;
  pagination?: ProductListResponse['data']['pagination'];
  params: ProductQueryParams;
  updateParams: (newParams: Partial<ProductQueryParams>, shouldRedirect?: boolean) => void;
}

export const useProducts = (): UseProductsReturn => {
  const { params, updateParams } = useProductQuery();

  const query = useQuery({
    queryKey: ['products', params],
    queryFn: () => productService.getProducts(params),
    placeholderData: keepPreviousData,
    staleTime: 5000,
  });

  return {
    products: query.data?.data?.products || [],
    results: query.data?.data?.results || 0, // Dữ liệu từ file ProductListResponse bạn cung cấp
    isLoading: query.isLoading,
    isPlaceholderData: query.isPlaceholderData,
    pagination: query.data?.data?.pagination,
    params,
    updateParams,
  };
};