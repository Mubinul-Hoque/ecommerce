import { useQuery } from "@tanstack/react-query";
import { fetchCategories } from "@/lib/api";
import { Category } from "@/lib/types";

export const CATEGORY_QUERY_KEYS = {
  all: ["categories"] as const,
};

/**
 * Custom React Query hook for fetching categories.
 */
export function useCategoriesQuery() {
  return useQuery<Category[]>({
    queryKey: CATEGORY_QUERY_KEYS.all,
    queryFn: () => fetchCategories(),
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
}
