import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { cartService } from '@/modules/cart/services/cartService';
import { useAuthStore } from '@/store/useAuthStore';
import type { Cart, CartItem } from '@/types/cart';
import type { Product } from '@/types/product';
import toast from 'react-hot-toast';
import type { ApiError } from '@/types/auth';
import type { AxiosError } from 'axios';
import { getErrorMessage } from '@/utils/error-helper';

const CART_STORAGE_KEY = 'eco_shop_local_cart';

export const useCart = () => {
  const queryClient = useQueryClient();
  const { isAuthenticated, isInitialLoading } = useAuthStore();

  /**
   * HELPER: Cập nhật LocalStorage và ép buộc React Query làm mới UI
   * Đây là chìa khóa để fix lỗi "thêm thành công nhưng UI không đổi"
   */
  const syncLocalAndUI = (newItems: CartItem[]) => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(newItems));
    // Invalidate 'cart' để cả Header Badge và Cart Page cùng fetch lại data mới
    queryClient.invalidateQueries({ queryKey: ['cart', isAuthenticated] });
  };

  /**
   * 1. LẤY DỮ LIỆU GIỎ HÀNG
   * Tự động switch giữa API (User) và LocalStorage (Guest)
   */
  const cartQuery = useQuery<Cart>({
    queryKey: ['cart', isAuthenticated],
    queryFn: async () => {
      if (isAuthenticated) {
        return cartService.getCart();
      }

      // Logic cho Guest
      const localData = localStorage.getItem(CART_STORAGE_KEY);
      const items: CartItem[] = localData ? JSON.parse(localData) : [];

      const totalOriginalPrice = items.reduce((s, i) => s + i.product.price * i.quantity, 0);
      const totalFinalPrice = items.reduce((s, i) => s + i.product.finalPrice * i.quantity, 0);

      return {
        items,
        cartStats: {
          totalOriginalPrice,
          totalFinalPrice,
          totalDiscount: totalOriginalPrice - totalFinalPrice,
          itemCount: items.reduce((sum, i) => sum + i.quantity, 0), // Tổng số lượng SP
        },
      } as Cart;
    },
    // Không treo loading khi đang check Auth khởi tạo
    enabled: !isInitialLoading,
    staleTime: 5, // Coi dữ liệu là mới trong 5 giây
  });

  /**
   * 2. THÊM VÀO GIỎ HÀNG
   */
  const addToCartMutation = useMutation({
    mutationFn: async ({ product, quantity }: { product: Product; quantity: number }) => {
      if (isAuthenticated) {
        return cartService.addToCart({ productId: product._id, quantity });
      }

      // Đọc trực tiếp từ LocalStorage để đảm bảo lấy bản mới nhất (Fix lỗi race condition)
      const localData = localStorage.getItem(CART_STORAGE_KEY);
      const currentItems: CartItem[] = localData ? JSON.parse(localData) : [];
      
      const existingIndex = currentItems.findIndex((i) => i.product._id === product._id);
      let newItems: CartItem[];

      if (existingIndex > -1) {
        newItems = [...currentItems];
        newItems[existingIndex].quantity += quantity;
      } else {
        newItems = [
          ...currentItems,
          { _id: `local_${Date.now()}`, product, quantity },
        ];
      }

      syncLocalAndUI(newItems);
    },
    onSuccess: () => {
      toast.success('Đã thêm vào giỏ hàng');
    },
     onError: (error: AxiosError<ApiError>) => {

      toast.error(getErrorMessage(error) || 'Lỗi cập nhật số lượng');

    },
  });

  /**
   * 3. CẬP NHẬT SỐ LƯỢNG (Tăng/Giảm)
   */
  const updateQuantityMutation = useMutation({
    mutationFn: async ({ productId, quantity }: { productId: string; quantity: number }) => {
      if (isAuthenticated) {
        return cartService.updateQuantity({ productId: productId, quantity });
      }

      const localData = localStorage.getItem(CART_STORAGE_KEY);
      const currentItems: CartItem[] = localData ? JSON.parse(localData) : [];
      
      const newItems = currentItems.map((i) =>
        i.product._id === productId ? { ...i, quantity } : i
      );
      
      syncLocalAndUI(newItems);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['cart', isAuthenticated] }),
  });

  /**
   * 4. XÓA SẢN PHẨM
   */
  const removeItemMutation = useMutation({
    mutationFn: async (productId: string) => {
      if (isAuthenticated) {
        return cartService.removeItem(productId);
      }

      const localData = localStorage.getItem(CART_STORAGE_KEY);
      const currentItems: CartItem[] = localData ? JSON.parse(localData) : [];
      const newItems = currentItems.filter((i) => i.product._id !== productId);
      
      syncLocalAndUI(newItems);
    },
    onSuccess: () => {
      toast.success('Đã xóa sản phẩm');
    },
  });

  /**
   * 5. GỘP GIỎ HÀNG (Merge)
   * Gọi hàm này ngay sau khi Login thành công
   */
  const mergeCart = async () => {
    const localData = localStorage.getItem(CART_STORAGE_KEY);
    if (localData && isAuthenticated) {
      try {
        const items: CartItem[] = JSON.parse(localData);
        if (items.length > 0) {
          const payload = items.map((i) => ({
            productId: i.product._id,
            quantity: i.quantity,
          }));
          await cartService.mergeCart(payload);
          localStorage.removeItem(CART_STORAGE_KEY);
          queryClient.invalidateQueries({ queryKey: ['cart', isAuthenticated] });
        }
      } catch (error) {
        console.error('Merge cart failed', error);
      }
    }
  };

  return {
    cart: cartQuery.data,
    isLoading: cartQuery.isLoading,
    isAdding: addToCartMutation.isPending,
    addToCart: addToCartMutation.mutate,
    updateQuantity: updateQuantityMutation.mutate,
    removeItem: removeItemMutation.mutate,
    mergeCart,
  };
};