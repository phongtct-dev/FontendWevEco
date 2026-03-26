import type { Product } from "./product";

export type OrderStatus = "PENDING" | "CONFIRMED" | "SHIPPING" | "DELIVERED" | "SUCCESS" | "CANCELLED";
export type PaymentMethod = "COD" | "ONLINE";
export type PaymentStatus = "UNPAID" | "PAID" | "REFUNDED";

export interface VoucherCheckResponse {
  success: boolean;
  message: string;
  data: {
    voucherId: string;
    code: string;
    discountAmount: number;
    finalTotal: number;
  };
}

export interface CheckoutPayload {
  shippingAddress: {
    fullName: string;
    phone: string;
    address: string;
  };
  paymentMethod: PaymentMethod;
  voucherCode?: string;
}

export interface Order {
  _id: string;
  user: string;
  items: Array<{
    product: Product | string;
    name: string;
    price: number;
    salePrice: number;
    quantity: number;
  }>;
  voucher?: {
    code: string;
    discountAmount: number;
  };
  totalProductPrice: number;
  finalAmount: number;
  shippingAddress: {
    fullName: string;
    phone: string;
    address: string;
  };
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  createdAt: string;
}

export interface CheckoutResponse {
  success: boolean;
  message: string;
  data: {
    _id: string;
    // URL thanh toán Stripe (chỉ có khi chọn ONLINE)
    checkoutUrl?: string; 
  };
}
export interface OrderResponse {
  success: boolean;
  message: string;
  data: {
    results: number;
    total: number;
    orders: Order[]; // Đây mới là mảng chúng ta cần
  };
}

// Cấu trúc data trả về cho danh sách (Array)
export interface OrderListResponse {
  results: number;
  total: number;
  orders: Order[];
}