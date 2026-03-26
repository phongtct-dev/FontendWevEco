export interface Voucher {
  _id: string;
  code: string;
  discountPercentage: number;
  maxDiscountAmount: number;
  minOrderAmount: number;
  usageLimit: number;
  usedCount: number;
  expiryDate: string;
  isLocked: boolean;
  createdAt: string;
}

export interface VoucherListContainer {
  data: Voucher[];
  pagination: {
    totalItems: number;
    totalPages: number;
    currentPage: number;
    limit: number;
  };
}

export interface CreateVoucherPayload {
  code: string;
  discountPercentage: number;
  maxDiscountAmount: number;
  minOrderAmount: number;
  usageLimit: number;
  expiryDate: string;
}