export interface Category {
  id: number;
  parent_id?: number | null;
  name: string;
  slug: string;
  image?: string | null;
  description?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface Brand {
  id: number;
  name: string;
  slug: string;
  logo?: string | null;
  is_featured?: boolean | number;
}

export interface ProductVariant {
  id: number;
  product_id: number;
  color?: string | null;
  size?: string | null;
  sku: string;
  price: number;
  stock_quantity: number;
}

export interface ProductImage {
  id: number;
  product_id: number;
  image_url: string;
  is_primary: boolean | number;
  sort_order?: number;
}

export interface Product {
  id: number;
  category_id?: number;
  brand_id?: number | null;
  name: string;
  slug: string;
  sku?: string;
  price: number;
  discount_price?: number | null;
  stock_quantity?: number;
  stock_threshold?: number;
  short_description?: string;
  full_description?: string;
  main_image?: string;
  image?: string;
  rating?: number;
  review_count?: number;
  stock_sold?: number;
  is_featured?: boolean | number;
  is_active?: boolean | number;
  category_name?: string;
  category?: string;
  subcategory?: string;
  category_slug?: string;
  brand_name?: string;
  images?: ProductImage[] | string[];
  variants?: ProductVariant[];
  originalPrice?: number;
  discountPercentage?: number;
  reviewCount?: number;
  stockSold?: number;
  totalStock?: number;
  isNew?: boolean;
  isBestSeller?: boolean;
  isFlashSale?: boolean;
  brand?: string;
  color?: string;
  size?: string;
  inStock?: boolean;
  shortDesc?: string;
  fullDesc?: string;
  specifications?: Record<string, string>;
  features?: string[];
  created_at?: string;
  updated_at?: string;
}
