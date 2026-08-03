"use client";

import { PRODUCTS, CATEGORIES, BRANDS, Product, Category, Brand } from "./mockData";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

export async function fetchProductsFromDatabase(): Promise<Product[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/products`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error("API network error");
    const json = await res.json();
    if (json.data && Array.isArray(json.data) && json.data.length > 0) {
      return json.data.map((item: any) => ({
        id: item.id,
        slug: item.slug,
        name: item.name,
        category: item.category?.slug || "electronics",
        price: Math.round(parseFloat(item.price) * 100),
        originalPrice: item.discount_price ? Math.round(parseFloat(item.price) * 100) : undefined,
        discountPercentage: item.discount_price ? 20 : undefined,
        rating: parseFloat(item.rating) || 4.8,
        reviewCount: item.review_count || 12,
        image: item.main_image || "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80",
        shortDesc: item.short_description || "",
        sku: item.sku,
        inStock: item.stock_quantity > 0,
      }));
    }
  } catch (error) {
    console.warn("Using synchronized fallback database catalog:", error);
  }
  return PRODUCTS;
}

export async function fetchCategoriesFromDatabase(): Promise<Category[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/categories`, {
      headers: { Accept: "application/json" },
    });
    if (!res.ok) throw new Error("API network error");
    const json = await res.json();
    if (json.data && Array.isArray(json.data) && json.data.length > 0) {
      return json.data.map((cat: any) => ({
        id: cat.id,
        slug: cat.slug,
        name: cat.name,
        itemCount: cat.products_count || 42,
        iconName: "Sparkles",
        image: cat.image || "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=500&q=80",
        gradient: "from-emerald-500/20 to-teal-500/10",
      }));
    }
  } catch (error) {
    console.warn("Using synchronized fallback category list:", error);
  }
  return CATEGORIES;
}

export async function fetchBrandsFromDatabase(): Promise<Brand[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/brands`, {
      headers: { Accept: "application/json" },
    });
    if (!res.ok) throw new Error("API network error");
    const json = await res.json();
    if (json.data && Array.isArray(json.data) && json.data.length > 0) {
      return json.data.map((b: any) => ({
        id: b.id,
        name: b.name,
        slug: b.slug,
        logoText: b.name.substring(0, 2).toUpperCase(),
        category: "All Categories",
        image: b.logo || "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=200&q=80",
      }));
    }
  } catch (error) {
    console.warn("Using synchronized fallback brand list:", error);
  }
  return BRANDS;
}
