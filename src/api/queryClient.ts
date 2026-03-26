import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false, // Tránh load lại data khi chuyển tab
      retry: 1, // Thử lại 1 lần nếu lỗi
      staleTime: 1000 * 60 * 5, // Data coi là "cũ" sau 5 phút
    },
  },
});