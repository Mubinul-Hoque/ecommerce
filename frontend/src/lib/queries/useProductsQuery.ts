import { useQuery } from "@tanstack/react-query";
import { fetchProducts, fetchProductBySlug } from "@/lib/api";
import { Product } from "@/lib/types";

export const PRODUCT_QUERY_KEYS = {
  all: ["products"] as const,
  list: (filters?: Record<string, any>) => ["products", "list", filters] as const,
  detail: (slug: string) => ["products", "detail", slug] as const,
};

/**
 * Custom React Query hook for fetching products list with caching and automatic background refetching.
 */
export function useProductsQuery(filters?: { category?: string; brand?: string; search?: string }) {
  return useQuery<Product[]>({
    queryKey: PRODUCT_QUERY_KEYS.list(filters),
    queryFn: () => fetchProducts(filters),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

/**
 * Custom React Query hook for fetching a single product details by slug.
 */
export function useProductDetailQuery(slug: string) {
  return useQuery<Product | null>({
    queryKey: PRODUCT_QUERY_KEYS.detail(slug),
    queryFn: () => fetchProductBySlug(slug),
    enabled: Boolean(slug),
    staleTime: 1000 * 60 * 5,
  });
}
