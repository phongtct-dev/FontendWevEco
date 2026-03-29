// src/modules/category/hooks/useCategoryActions.ts
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { categoryService } from '../services/categoryService';
import toast from 'react-hot-toast';
import { AxiosError } from 'axios';
import type { ApiError } from '@/types/api';
import { getErrorMessage } from '@/utils/error-helper';

export const useCategoryActions = () => {
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: (data: FormData) => categoryService.create(data),
    onSuccess: () => {
      toast.success('Thêm danh mục thành công!');
      queryClient.invalidateQueries({ queryKey: ['categories'] });
    },
    onError: (error: AxiosError<ApiError>) => {
      const message = error.response?.data?.message || 'Lỗi khi tạo danh mục';
      toast.error(message);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: FormData }) => 
      categoryService.update(id, data),
    onSuccess: () => {
      toast.success('Cập nhật thành công!');
      queryClient.invalidateQueries({ queryKey: ['categories'] });
    },
    onError: (error: AxiosError<ApiError>) => {
      toast.error(getErrorMessage(error) || 'Lỗi khi cập nhật');
    }
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => categoryService.delete(id),
    onSuccess: () => {
      toast.success('Đã xóa danh mục');
      queryClient.invalidateQueries({ queryKey: ['categories'] });
    },
    onError: (error: AxiosError<ApiError>) => {
      toast.error(getErrorMessage(error) || 'Không thể xóa danh mục');
    }
  });

  return {
    createCategory: createMutation.mutateAsync,
    updateCategory: updateMutation.mutateAsync,
    deleteCategory: deleteMutation.mutateAsync,
    isPending: createMutation.isPending || updateMutation.isPending || deleteMutation.isPending
  };
};