import type { Pagination } from "./api";
import type { User } from "./auth";

export interface RevenueStats {
  totalRevenue: number;
  orderCount: number;
  averageOrderValue: number;
  monthlyRevenue?: { month: string; amount: number }[];
}

export interface InventoryStats {
  totalProducts: number;
  lowStockCount: number;
  outOfStockCount: number;
  stockByStatus: { _id: string; count: number }[];
}

export interface ProductPerformance {
  _id: string;
  name: string;
  sold: number;
  revenue: number;
}

export interface Employee extends User {
  createdAt: string;
  isBlocked: boolean;
}

export interface EmployeeListContainer {
  results: number;
  total: number;
  users: Employee[]; // Backend của bạn trả về field 'users'
  pagination: Pagination;
}

export interface CreateEmployeePayload {
  fullName: string;
  email: string;
  password?: string;
  role: 'staff' | 'shipper';
}


export interface Employee extends User {
  isBlocked: boolean;
  createdAt: string;
}


export interface CreateEmployeePayload {
  fullName: string;
  email: string;
  password?: string;
  role: 'staff' | 'shipper';
}
export type BaseQueryParams = {
  page?: number | string;
  limit?: number | string;
  sort?: string;
  keyword?: string;
  status?: string;
  role?: string; // Thêm role cho trang nhân viên
  [key: string]: unknown; // Đây là "chìa khóa" để fix lỗi Index Signature
};

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  pagination?: {
    totalItems: number;
    totalPages: number;
    currentPage: number;
    limit: number;
  };
}

export interface EmployeeListContainer {
  result: number; // Khớp với "result" trong JSON
  data: Employee[]; // ĐỔI TỪ users THÀNH data ĐỂ KHỚP JSON BACKEND
  pagination: Pagination;
}


export interface Customer {
  _id: string;
  fullName: string;
  email: string;
  avatar: string;
  rank: 'Member' | 'Silver' | 'Gold' | 'Diamond';
  totalSpent: number;
  isActive: boolean;
  role: string;
  createdAt: string;
}

export interface CustomerListContainer {
  data: Customer[];
  pagination: {
    totalItems: number;
    totalPages: number;
    currentPage: number;
    limit: number;
  };
}