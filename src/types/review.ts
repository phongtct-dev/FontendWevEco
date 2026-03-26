import type { User } from "./auth";

export interface Review {
  _id: string;
  review: string;
  rating: number;
  product: string | { _id: string; name: string; image?: string };
  user: Pick<User, "fullName" | "avatar"> & { _id: string };
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateReviewPayload {
  productId: string;
  rating: number;
  review: string;
}

export interface ReviewListContainer {
  data: Review[];
  pagination: {
    totalItems: number;
    totalPages: number;
    currentPage: number;
    limit: number;
  };
}

// Interface phục vụ bóc tách dữ liệu từ API thô của bạn
export interface RawReviewResponse {
  results: number;
  data: Review[];
}