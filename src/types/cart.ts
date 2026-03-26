import type { Product } from './product';

export interface CartItem {
  _id: string;
  product: Product; // API thường dùng .populate('items.product')
  quantity: number;
}

export interface CartStats {
  totalOriginalPrice: number;
  totalFinalPrice: number;
  totalDiscount: number;
  itemCount: number;
}

export interface Cart {
  _id: string;
  user: string;
  items: CartItem[];
  cartStats: CartStats; // Virtual từ Backend
  createdAt: string;
  updatedAt: string;
}

export interface AddToCartPayload {
  productId: string;
  quantity: number;
}