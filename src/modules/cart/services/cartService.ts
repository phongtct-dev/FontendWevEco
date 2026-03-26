import apiClient from '@/api/apiClient';
import type { Cart, AddToCartPayload } from '@/types/cart';

export const cartService = {
  getCart: async (): Promise<Cart> => {
    const { data } = await apiClient.get<{ success: boolean; data: Cart }>('/cart');
    return data.data;
  },

  addToCart: async (payload: AddToCartPayload): Promise<void> => {
    await apiClient.post('/cart', payload);
  },

  updateQuantity: async (payload: AddToCartPayload): Promise<void> => {
    await apiClient.patch('/cart', payload);
  },

  removeItem: async (productId: string): Promise<void> => {
    await apiClient.delete(`/cart/${productId}`);
  },

  mergeCart: async (items: { productId: string, quantity: number }[]): Promise<Cart> => {
    const { data } = await apiClient.post<{ success: boolean; data: Cart }>('/cart/merge', { items });
    return data.data;
  }
};