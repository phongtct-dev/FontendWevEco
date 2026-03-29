// src/modules/product/hooks/useProductQuery.ts
import { useSearchParams, useNavigate, useLocation } from 'react-router-dom';

export interface ProductQueryParams {
  keyword?: string;
  page?: string | number;
  sort?: string;
  category?: string;
  isPromotion?: string | boolean;
  "price[gte]"?: string | number;
  "price[lte]"?: string | number;
  "ratingsAverage[gte]"?: string | number;
  [key: string]: string | number | boolean | undefined; 
}

export const useProductQuery = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const params = Object.fromEntries(searchParams.entries()) as ProductQueryParams;

  const updateParams = (
  newParams: Partial<ProductQueryParams>, 
  shouldRedirect = false
) => {
  const updated = new URLSearchParams(searchParams);

  Object.entries(newParams).forEach(([key, value]) => {
    if (!value) {
      updated.delete(key);
    } else {
      updated.set(key, String(value));
    }
  });

  if (!newParams.page) updated.set('page', '1');

  // ✅ Case 1: redirect sang search
  if (shouldRedirect && pathname !== '/search') {
    navigate(`/home/search?${updated.toString()}`);
    return;
  }

  // ✅ Case 2: đang ở search → update URL
  if (pathname === '/home/search') {
    setSearchParams(updated);
  }

  // ❌ Case Home → KHÔNG làm gì cả
};

  const clearFilters = () => setSearchParams({});

  return { params, updateParams, clearFilters };
};