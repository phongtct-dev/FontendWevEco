import type { Pagination } from "./api";

export interface ProductImage {
  url: string;
  public_id: string;
  _id: string;
  id?: string;
}

export interface Category {
  _id: string;
  name: string;
}

export interface Product {
_id: string;
  name: string;
  slug: string;
  sku: string;
  category: {
    _id: string;
    name: string;
  };
  brand: string;
  price: number;
  isPublished: boolean;
  salePrice: number;
  discountPercent: number;
  discountStart?: string;
  discountEnd?: string;
  isOnSale: boolean;
  stock: number;
  unit: string;
  sold: number;
  ratingsAverage: number;
  ratingsQuantity: number;
  description?: string; // THÊM DÒNG NÀY (Dấu ? vì có thể null)
  images: {
    url: string;
    public_id: string;
    _id: string;
  }[];
  finalPrice: number; // Virtual field
  isPromotionActive: boolean; // Virtual field
  createdAt: string;
  updatedAt: string;
}

// Đây là phần bạn đang thiếu 'export'
export interface ProductQueryParams {
  keyword?: string;
  page?: string | number;
  limit?: string | number;
  sort?: string;
  category?: string;
  isPromotion?: string | boolean;
  "price[gte]"?: string | number;
  "price[lte]"?: string | number;
}

export interface ProductListResponse {
  success: boolean;
  message: string;
  data: {
    pagination: {
      totalItems: number;
      totalPages: number;
      currentPage: number;
      limit: number;
    };
    results: number;
    products: Product[];
  };
}

// Dữ liệu dùng cho Formik
export interface ProductFormValues {
  name: string;
  sku: string;
  category: string; // ID của danh mục
  brand: string;
  price: number;
  stock: number;
  description: string;
  unit: string;
  isPublished: boolean;
  images: File[]; // Dùng cho tạo mới hoặc thay thế toàn bộ
}

export interface AdminProductResponse {
  products: Product[];
  pagination: Pagination;
}


export interface PromotionPayload {
  discountPercent: number;
  discountStart: string;
  discountEnd: string;
}

export interface ProductPromotionContainer {
  data: Product[];
  pagination: {
    totalItems: number;
    totalPages: number;
    currentPage: number;
    limit: number;
  };
}