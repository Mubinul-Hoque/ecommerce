export type OrderStatus =
  | "New"
  | "Processing"
  | "Shipped"
  | "Delivered"
  | "Cancelled"
  | "Refunded"
  | "Return Request";

export type PaymentStatus = "Pending" | "Paid" | "Failed" | "Refunded";

export interface OrderItem {
  id?: number;
  order_id?: number;
  product_id: number;
  variant_id?: number | null;
  product_name: string;
  sku: string;
  unit_price: number;
  quantity: number;
  subtotal: number;
}

export interface Order {
  id: number | string;
  order_number: string;
  user_id?: number | null;
  guest_email?: string | null;
  coupon_code?: string | null;
  subtotal: number;
  discount_amount: number;
  tax_amount: number;
  shipping_cost: number;
  grand_total: number;
  payment_gateway: string;
  payment_status: PaymentStatus;
  order_status: OrderStatus;
  shipping_recipient: string;
  shipping_phone: string;
  shipping_address: string;
  shipping_city: string;
  courier_name?: string | null;
  tracking_number?: string | null;
  items?: OrderItem[];
  created_at?: string;
  updated_at?: string;
}

export interface DeliveryZone {
  id: number;
  zone_name: string;
  districts: string[];
  charge: number;
  estimated_days: number;
  is_active: boolean | number;
  sort_order: number;
}
