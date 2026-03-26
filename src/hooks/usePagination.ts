// src/hooks/usePagination.ts
import { useSearchParams } from 'react-router-dom';

interface PaginationHookReturn {
  page: number;
  limit: number;
  setPage: (newPage: number) => void;
  setLimit: (newLimit: number) => void;
  // Params để quăng trực tiếp vào API call của TanStack Query
  paginationParams: {
    page: number;
    limit: number;
  };
}

export const usePagination = (defaultLimit: number = 10): PaginationHookReturn => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Đọc từ URL, nếu không có thì dùng mặc định (tránh hard-code)
  const page = Number(searchParams.get('page')) || 1;
  const limit = Number(searchParams.get('limit')) || defaultLimit;

  const setPage = (newPage: number) => {
    searchParams.set('page', String(newPage));
    setSearchParams(searchParams, { replace: true });
  };

  const setLimit = (newLimit: number) => {
    searchParams.set('limit', String(newLimit));
    searchParams.set('page', '1'); // Reset về trang 1 khi đổi số lượng hiển thị
    setSearchParams(searchParams, { replace: true });
  };

  return {
    page,
    limit,
    setPage,
    setLimit,
    paginationParams: { page, limit },
  };
};