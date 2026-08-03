"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  TrendingUp,
  DollarSign,
  ShoppingBag,
  Users,
  Package,
  AlertTriangle,
  Clock,
  RefreshCw,
  ArrowUpRight,
  Truck,
  CheckCircle,
  Loader2,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

interface DashboardStats {
  total_orders: number;
  total_revenue: number;
  total_products: number;
  total_customers: number;
  recent_orders: Order[];
  low_stock: LowStockItem[];
}

interface Order {
  id: number;
  order_number: string;
  order_status: string;
  payment_status: string;
  payment_gateway: string;
  grand_total: number;
  created_at: string;
  user?: { id: number; name: string; email: string } | null;
  shipping_recipient?: string;
}

interface LowStockItem {
  id: number;
  name: string;
  sku: string;
  stock_quantity: number;
  stock_threshold: number;
  main_image?: string;
}

const STATUS_STYLES: Record<string, string> = {
  New:           "bg-amber-50 text-amber-600",
  Processing:    "bg-blue-50 text-blue-600",
  Shipped:       "bg-purple-50 text-purple-600",
  Delivered:     "bg-[#eaf5ef] text-[#2d7a4c]",
  Cancelled:     "bg-rose-50 text-rose-500",
  Refunded:      "bg-gray-100 text-gray-500",
  "Return Request": "bg-orange-50 text-orange-600",
};

function timeAgo(dateStr: string) {
  const diff = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
  if (diff < 60)   return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400)return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

export default function AdminDashboardPage() {
  const { token } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [lastRefreshed, setLastRefreshed] = useState<Date>(new Date());

  const fetchStats = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/admin/dashboard/stats`, {
        headers: {
          Accept: "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      });
      const json = await res.json();
      if (json.success) {
        setStats(json.data);
        setLastRefreshed(new Date());
      }
    } catch (e) {
      console.error("Failed to load dashboard stats", e);
    }
    setLoading(false);
  }, [token]);

  useEffect(() => { fetchStats(); }, [fetchStats]);

  const metricCards = stats
    ? [
        {
          label:   "Gross Revenue",
          value:   `৳${Number(stats.total_revenue).toLocaleString("en-BD", { minimumFractionDigits: 2 })}`,
          subtext: "From paid orders",
          icon:    DollarSign,
          color:   "bg-[#eaf5ef] text-[#2d7a4c]",
          trend:   "text-[#2d7a4c]",
        },
        {
          label:   "Total Orders",
          value:   `${stats.total_orders.toLocaleString()} Orders`,
          subtext: "All time orders",
          icon:    ShoppingBag,
          color:   "bg-blue-50 text-blue-600",
          trend:   "text-blue-600",
        },
        {
          label:   "Active Products",
          value:   `${stats.total_products.toLocaleString()} Products`,
          subtext: "Published & live",
          icon:    Package,
          color:   "bg-purple-50 text-purple-600",
          trend:   "text-purple-600",
        },
        {
          label:   "Total Customers",
          value:   `${stats.total_customers.toLocaleString()} Users`,
          subtext: "Registered accounts",
          icon:    Users,
          color:   "bg-amber-50 text-amber-600",
          trend:   "text-amber-600",
        },
      ]
    : [];

  return (
    <div className="flex-1 overflow-y-auto bg-[#f8faf9]">
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <div>
          <h1 className="text-xl font-black text-gray-900 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[#2d7a4c]" /> Admin Dashboard
          </h1>
          <p className="text-[11px] text-gray-400 font-medium mt-0.5">
            Last updated: {lastRefreshed.toLocaleTimeString()}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={fetchStats}
            disabled={loading}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-xs font-bold text-gray-600 hover:bg-gray-50 transition-all disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
          <Link
            href="/admin/orders"
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2d7a4c] hover:bg-[#23633d] text-white font-bold text-xs shadow-md transition-all"
          >
            <ShoppingBag className="w-3.5 h-3.5" /> Manage Orders
          </Link>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Loading Skeleton */}
        {loading && !stats && (
          <div className="flex items-center justify-center py-20">
            <div className="text-center space-y-3">
              <Loader2 className="w-8 h-8 text-[#2d7a4c] animate-spin mx-auto" />
              <p className="text-sm font-bold text-gray-400">Loading live stats…</p>
            </div>
          </div>
        )}

        {/* Metric Cards */}
        {stats && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {metricCards.map((card) => (
                <div key={card.label} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-xs space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">{card.label}</span>
                    <div className={`p-2 rounded-xl ${card.color}`}>
                      <card.icon className="w-4 h-4" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-gray-900">{card.value}</h3>
                    <div className={`flex items-center gap-1 text-[11px] font-bold ${card.trend} pt-1`}>
                      <ArrowUpRight className="w-3 h-3" /> {card.subtext}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Middle Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Low Stock Alerts */}
              <div className="lg:col-span-5 bg-white rounded-2xl border border-gray-100 p-5 shadow-xs">
                <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-4">
                  <h2 className="text-sm font-extrabold text-gray-900 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                    Low Stock Alerts
                    {stats.low_stock.length > 0 && (
                      <span className="bg-amber-50 text-amber-600 text-[10px] font-black px-2 py-0.5 rounded-full">
                        {stats.low_stock.length}
                      </span>
                    )}
                  </h2>
                  <Link href="/admin/inventory" className="text-[11px] font-bold text-[#2d7a4c] hover:underline">
                    View All →
                  </Link>
                </div>
                {stats.low_stock.length === 0 ? (
                  <div className="py-8 text-center">
                    <CheckCircle className="w-8 h-8 text-[#2d7a4c] mx-auto mb-2" />
                    <p className="text-xs font-bold text-gray-400">All products well-stocked!</p>
                  </div>
                ) : (
                  <div className="divide-y divide-gray-100 space-y-0">
                    {stats.low_stock.map((prod) => (
                      <div key={prod.id} className="py-3 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          {prod.main_image ? (
                            <img src={prod.main_image} alt={prod.name} className="w-9 h-9 rounded-xl object-cover border border-gray-100 shrink-0" />
                          ) : (
                            <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center shrink-0">
                              <Package className="w-4 h-4 text-gray-400" />
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="text-xs font-extrabold text-gray-900 line-clamp-1">{prod.name}</p>
                            <p className="text-[10px] text-gray-400">{prod.sku}</p>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="text-xs font-black text-amber-600 block">{prod.stock_quantity} left</span>
                          <span className="text-[10px] text-gray-400">Min: {prod.stock_threshold}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Quick Links */}
              <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-100 p-5 shadow-xs">
                <h2 className="text-sm font-extrabold text-gray-900 border-b border-gray-100 pb-3 mb-4">
                  Quick Actions
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    { href: "/admin/products",       label: "Add Product",        icon: Package,    color: "bg-[#eaf5ef] text-[#2d7a4c]" },
                    { href: "/admin/orders",         label: "View Orders",        icon: ShoppingBag, color: "bg-blue-50 text-blue-600" },
                    { href: "/admin/customers",      label: "Customers",          icon: Users,      color: "bg-amber-50 text-amber-600" },
                    { href: "/admin/inventory",      label: "Stock Levels",       icon: AlertTriangle, color: "bg-rose-50 text-rose-500" },
                    { href: "/admin/delivery-zones", label: "Delivery Zones",     icon: Truck,      color: "bg-purple-50 text-purple-600" },
                    { href: "/admin/marketing",      label: "Coupons",            icon: TrendingUp, color: "bg-orange-50 text-orange-600" },
                  ].map(({ href, label, icon: Icon, color }) => (
                    <Link
                      key={href}
                      href={href}
                      className="flex flex-col items-center gap-2 p-4 rounded-xl border border-gray-100 hover:border-[#2d7a4c] hover:shadow-md transition-all group text-center"
                    >
                      <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-extrabold text-gray-700 group-hover:text-[#2d7a4c]">{label}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Orders Table */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                <h2 className="text-sm font-extrabold text-gray-900 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#2d7a4c]" /> Recent Orders
                </h2>
                <Link href="/admin/orders" className="text-[11px] font-bold text-[#2d7a4c] hover:underline">
                  View All →
                </Link>
              </div>

              {stats.recent_orders.length === 0 ? (
                <div className="py-10 text-center text-sm font-bold text-gray-400">No orders yet.</div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#f8faf9] text-gray-400 font-black uppercase tracking-wider text-[10px]">
                      <tr>
                        <th className="py-3 px-5">Order</th>
                        <th className="py-3 px-5">Customer</th>
                        <th className="py-3 px-5">Payment</th>
                        <th className="py-3 px-5">Amount</th>
                        <th className="py-3 px-5">Status</th>
                        <th className="py-3 px-5 text-right">Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {stats.recent_orders.map((ord) => (
                        <tr key={ord.id} className="hover:bg-gray-50/80 transition-colors">
                          <td className="py-3 px-5 font-black text-gray-900">{ord.order_number}</td>
                          <td className="py-3 px-5 font-bold text-gray-800">
                            {ord.user?.name || ord.shipping_recipient || "Guest"}
                          </td>
                          <td className="py-3 px-5 font-semibold text-[#2d7a4c]">{ord.payment_gateway}</td>
                          <td className="py-3 px-5 font-extrabold text-gray-900">
                            ৳{Number(ord.grand_total).toLocaleString("en-BD", { minimumFractionDigits: 2 })}
                          </td>
                          <td className="py-3 px-5">
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${STATUS_STYLES[ord.order_status] || "bg-gray-100 text-gray-500"}`}>
                              {ord.order_status}
                            </span>
                          </td>
                          <td className="py-3 px-5 text-right text-gray-400 font-medium">
                            {timeAgo(ord.created_at)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
