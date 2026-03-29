// src/modules/product/hooks/useProductActions.ts
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { productService } from '../services/productService';
import toast from 'react-hot-toast';
import { AxiosError } from 'axios';
import type { ApiError } from '@/types/api';
import { getErrorMessage } from '@/utils/error-helper';

export const useProductActions = () => {
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: productService.create,
    onSuccess: () => {
      toast.success('Tạo sản phẩm thành công');
      queryClient.invalidateQueries({ queryKey: ['admin-products'] });
    },
    onError: (error: AxiosError<ApiError>) => {
      toast.error(getErrorMessage(error) || 'Lỗi khi tạo');
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: FormData }) => productService.update(id, data),
    onSuccess: () => {
      toast.success('Cập nhật thành công');
      queryClient.invalidateQueries({ queryKey: ['admin-products'] });
    },
    onError: (error: AxiosError<ApiError>) => {
      toast.error(getErrorMessage(error) || 'Lỗi khi cập nhật');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: productService.delete,
    onSuccess: () => {
      toast.success('Đã xóa sản phẩm');
      queryClient.invalidateQueries({ queryKey: ['admin-products'] });
    },
    onError: (error: AxiosError<ApiError>) => {
      toast.error(getErrorMessage(error) || 'Lỗi khi xóa');
    },
  });

  return {
    createProduct: createMutation.mutateAsync,
    updateProduct: updateMutation.mutateAsync,
    deleteProduct: deleteMutation.mutateAsync,
    isPending: createMutation.isPending || updateMutation.isPending || deleteMutation.isPending
  };
};