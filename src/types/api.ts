

// src/types/api.ts
export interface ApiError {
  status: string;
  message: string;
  // Thêm các trường khác nếu backend của bạn trả về (ví dụ: stack, error object)
  error?: {
    statusCode: number;
    status: string;
    isOperational?: boolean;
  };
}



export interface Pagination {
  totalItems: number;
  totalPages: number;
  currentPage: number;
  limit: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  pagination?: Pagination;
}

// Chuyển sang type để hỗ trợ Index Signature [key: string]: unknown
export type BaseQueryParams = {
  page?: number | string;
  limit?: number | string;
  sort?: string;
  keyword?: string;
  status?: string;
  role?: string; // Đã thêm role để fix lỗi ở trang EmployeeManagement
  [key: string]: unknown; // Fix lỗi Index Signature
};