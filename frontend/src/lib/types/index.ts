/**
 * Central re-export barrel for all domain types.
 * Import from "@/lib/types" instead of individual files.
 */
export type { Product, Category, Brand, ProductVariant, ProductImage } from "./product";
export type { Order, OrderItem, OrderStatus, PaymentStatus, DeliveryZone } from "./order";
export type { User, UserAddress } from "./user";
