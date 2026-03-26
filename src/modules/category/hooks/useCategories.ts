import { useQuery } from "@tanstack/react-query";
import { categoryService } from "../services/categoryService";
import type { BaseQueryParams } from "@/types/api";

export const useCategories = (params: BaseQueryParams) => {
  return useQuery({
    queryKey: ['categories', params],
    queryFn: () => categoryService.getAll(params),
  });
};