"use client";

import { PRODUCTS, CATEGORIES, BRANDS } from "./mockData";
import { Product, Category, Brand, DeliveryZone } from "./types";
import { API_BASE_URL } from "./constants";

export async function fetchProducts(filters?: { category?: string; brand?: string; search?: string }): Promise<Product[]> {
  try {
    let url = `${API_BASE_URL}/products`;
    const params = new URLSearchParams();
    if (filters?.category) params.append("category", filters.category);
    if (filters?.brand) params.append("brand", filters.brand);
    if (filters?.search) params.append("search", filters.search);
    if (params.toString()) url += `?${params.toString()}`;

    const res = await fetch(url, {
      headers: { Accept: "application/json" },
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error("API network error");
    const json = await res.json();
    if (json.data && Array.isArray(json.data) && json.data.length > 0) {
      return json.data;
    }
  } catch (error) {
    console.warn("Using synchronized fallback database catalog:", error);
  }
  return PRODUCTS as unknown as Product[];
}

export async function fetchProductBySlug(slug: string): Promise<Product | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/products/${slug}`, {
      headers: { Accept: "application/json" },
    });
    if (!res.ok) throw new Error("API network error");
    const json = await res.json();
    if (json.data) return json.data;
  } catch (error) {
    console.warn("Using fallback for product detail:", error);
  }
  const found = PRODUCTS.find((p) => p.slug === slug);
  return (found as unknown as Product) || null;
}

export async function fetchCategories(): Promise<Category[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/categories`, {
      headers: { Accept: "application/json" },
    });
    if (!res.ok) throw new Error("API network error");
    const json = await res.json();
    if (json.data && Array.isArray(json.data) && json.data.length > 0) {
      return json.data;
    }
  } catch (error) {
    console.warn("Using synchronized fallback category list:", error);
  }
  return CATEGORIES as unknown as Category[];
}

export async function fetchBrands(): Promise<Brand[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/brands`, {
      headers: { Accept: "application/json" },
    });
    if (!res.ok) throw new Error("API network error");
    const json = await res.json();
    if (json.data && Array.isArray(json.data) && json.data.length > 0) {
      return json.data;
    }
  } catch (error) {
    console.warn("Using synchronized fallback brand list:", error);
  }
  return BRANDS as unknown as Brand[];
}

export async function fetchDeliveryZones(): Promise<DeliveryZone[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/delivery-zones`, {
      headers: { Accept: "application/json" },
    });
    if (!res.ok) throw new Error("API network error");
    const json = await res.json();
    if (json.data && Array.isArray(json.data)) {
      return json.data;
    }
  } catch (error) {
    console.warn("Using fallback delivery zones:", error);
  }
  return [];
}

// Aliases for backward compatibility
export const fetchProductsFromDatabase = fetchProducts;
export const fetchCategoriesFromDatabase = fetchCategories;
export const fetchBrandsFromDatabase = fetchBrands;
