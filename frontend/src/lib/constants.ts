/**
 * App-wide constants — single source of truth.
 * Never hardcode these values in components.
 */

// ── API ───────────────────────────────────────────────────────────────────────
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://shoukheen.com.bd";

// ── Auth ──────────────────────────────────────────────────────────────────────
export const AUTH_TOKEN_KEY   = "shoukheen_auth_token_v1";
export const AUTH_USER_KEY    = "shoukheen_auth_user_v1";

/** Roles that have access to the admin dashboard */
export const ADMIN_ROLES = [
  "Super Admin",
  "Store Manager",
  "Inventory Staff",
  "Support Staff",
] as const;

export type AdminRole = (typeof ADMIN_ROLES)[number];

// ── Currency ──────────────────────────────────────────────────────────────────
export const CURRENCY_CODE   = "BDT";
export const CURRENCY_SYMBOL = "৳";
export const DEFAULT_LOCALE  = "bn-BD";

// ── Delivery ──────────────────────────────────────────────────────────────────
export const DHAKA_DELIVERY_CHARGE   = 60;   // BDT
export const OUTSIDE_DELIVERY_CHARGE = 120;  // BDT

// ── Pagination ────────────────────────────────────────────────────────────────
export const DEFAULT_PAGE_SIZE = 20;

// ── Routes ────────────────────────────────────────────────────────────────────
export const ROUTES = {
  home:            "/",
  products:        "/products",
  categories:      "/categories",
  brands:          "/brands",
  cart:            "/cart",
  checkout:        "/checkout",
  wishlist:        "/wishlist",
  account:         "/account",
  trackOrder:      "/track-order",
  contact:         "/contact",
  faq:             "/faq",
  login:           "/auth/login",
  register:        "/auth/register",
  forgotPassword:  "/auth/forgot-password",
  admin: {
    dashboard:      "/admin/dashboard",
    products:       "/admin/products",
    orders:         "/admin/orders",
    customers:      "/admin/customers",
    categories:     "/admin/categories",
    inventory:      "/admin/inventory",
    deliveryZones:  "/admin/delivery-zones",
    marketing:      "/admin/marketing",
    analytics:      "/admin/analytics",
    cms:            "/admin/cms",
    notifications:  "/admin/notifications",
    security:       "/admin/security",
    auditLogs:      "/admin/audit-logs",
  },
} as const;

// ── Image ─────────────────────────────────────────────────────────────────────
export const PLACEHOLDER_IMAGE =
  "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=600&q=80";
