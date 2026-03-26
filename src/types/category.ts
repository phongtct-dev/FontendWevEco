import type { Pagination } from "./api";

export interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image: string;
  sortOrder: number;
  productCount: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Data trả về từ API (khớp với Backend Response)
export interface CategoryData {
  results: number;
  categories: Category[];
  pagination: Pagination;
}

// Dùng cho Component CategoryList (User)
export interface ICategoryItemProps {
  name: string;
  image: string;
  active: boolean;
  onClick: () => void;
}

// Dùng cho Formik
export interface CategoryFormValues {
  name: string;
  description: string;
  image: File[]; 
}