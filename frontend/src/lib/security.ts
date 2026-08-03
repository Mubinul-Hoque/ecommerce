"use client";

// Security Utility Module

export type UserRole = "Super Admin" | "Store Manager" | "Inventory Staff" | "Support Staff" | "Customer";

export interface SecurityUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  permissions: string[];
}

// 1. Role-Based Access Control (RBAC) Helper
export function hasPermission(userRole: UserRole, requiredPermission: string): boolean {
  const rolePermissions: Record<UserRole, string[]> = {
    "Super Admin": ["*"],
    "Store Manager": ["manage_products", "manage_orders", "manage_categories", "view_analytics", "manage_marketing"],
    "Inventory Staff": ["manage_products", "manage_inventory"],
    "Support Staff": ["view_orders", "manage_customers", "view_notifications"],
    Customer: ["view_catalog", "place_order", "manage_account"],
  };

  const allowed = rolePermissions[userRole] || [];
  return allowed.includes("*") || allowed.includes(requiredPermission);
}

// 2. CSRF Token Generator & Validator
export function generateCSRFToken(): string {
  if (typeof window === "undefined") return "CSRF-TOKEN-SERVER-FALLBACK";
  const array = new Uint8Array(16);
  window.crypto.getRandomValues(array);
  return Array.from(array, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

// 3. XSS HTML Sanitizer
export function sanitizeXSS(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/\//g, "&#x2F;");
}

// 4. SQL Injection Protection / Parameterizer Simulation
export function escapeSQLInput(input: string): string {
  return input.replace(/[\0\x08\x09\x1a\n\r"'\\%]/g, (char) => {
    switch (char) {
      case "\0":
        return "\\0";
      case "\x08":
        return "\\b";
      case "\x09":
        return "\\t";
      case "\x1a":
        return "\\z";
      case "\n":
        return "\\n";
      case "\r":
        return "\\r";
      case '"':
      case "'":
      case "\\":
      case "%":
        return "\\" + char;
      default:
        return char;
    }
  });
}

// 5. Client-Side Rate Limiter Simulation
class RateLimiter {
  private requests: Map<string, number[]> = new Map();

  isAllowed(ipOrUser: string, limit = 100, windowMs = 60000): { allowed: boolean; remaining: number } {
    const now = Date.now();
    const timestamps = this.requests.get(ipOrUser) || [];
    const validTimestamps = timestamps.filter((ts) => now - ts < windowMs);

    if (validTimestamps.length >= limit) {
      return { allowed: false, remaining: 0 };
    }

    validTimestamps.push(now);
    this.requests.set(ipOrUser, validTimestamps);
    return { allowed: true, remaining: limit - validTimestamps.length };
  }
}

export const globalRateLimiter = new RateLimiter();
