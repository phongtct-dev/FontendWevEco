import { useSearchParams } from 'react-router-dom';
import type { BaseQueryParams } from '@/types/api';

/**
 * Hook dùng chung cho tất cả các trang danh sách (Ecommerce Admin/User)
 * @template T - Các trường filter bổ sung đặc thù (VD: { role: string })
 */
export const useTableFilters = <T extends Record<string, unknown>>() => {
  const [searchParams, setSearchParams] = useSearchParams();

  // 1. Chuyển đổi SearchParams từ URL thành Object
  // Chúng ta ép kiểu an toàn thông qua BaseQueryParams
  const params = {
    page: Number(searchParams.get('page')) || 1,
    limit: Number(searchParams.get('limit')) || 10,
    keyword: searchParams.get('keyword') || '',
    status: searchParams.get('status') || '',
    ...Object.fromEntries(searchParams.entries()),
  } as BaseQueryParams & T;

  // 2. Hàm cập nhật filter
  const updateFilters = (newFilters: Partial<BaseQueryParams & T>) => {
    const updatedParams = new URLSearchParams(searchParams);

    Object.entries(newFilters).forEach(([key, value]) => {
      // Logic xóa các giá trị rỗng để URL đẹp và Backend không bị filter sai
      if (value !== undefined && value !== null && value !== "") {
        updatedParams.set(key, String(value));
      } else {
        updatedParams.delete(key);
      }
    });

    // FIX LỖI ESLINT: Sử dụng toán tử 'in' thay vì 'hasOwnProperty'
    // Nếu trong newFilters KHÔNG có key 'page', mặc định reset về trang 1
    if (!('page' in newFilters)) {
      updatedParams.set('page', '1');
    }

    setSearchParams(updatedParams);
  };

  return { params, updateFilters };
};