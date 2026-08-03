"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BarChart3,
  TrendingUp,
  DollarSign,
  Users,
  ShoppingBag,
  ShoppingCart,
  Eye,
  Percent,
  ArrowUpRight,
  ArrowDownRight,
  Send,
  CheckCircle,
  FileText,
} from "lucide-react";
import { PRODUCTS } from "@/lib/mockData";

export default function AdminAnalyticsPage() {
  const [activeTab, setActiveTab] = useState<
    "sales" | "products" | "customers" | "revenue" | "visitors" | "conversion" | "abandoned"
  >("sales");

  const [toastMessage, setToastMessage] = useState("");

  const showNotification = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3000);
  };

  return (
    <div className="flex-1 overflow-y-auto bg-[#f8faf9]">
      {/* Header Banner */}
      <div className="bg-white border-b border-gray-100 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 mb-1">
            <Link href="/" className="hover:text-[#2d7a4c]">Home</Link>
            <span>/</span>
            <Link href="/admin/dashboard" className="hover:text-[#2d7a4c]">Admin</Link>
            <span>/</span>
            <span className="text-gray-900 font-bold">Analytics Suite</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 flex items-center gap-2">
                <BarChart3 className="w-7 h-7 text-[#2d7a4c]" /> Comprehensive Business Analytics Suite
              </h1>
              <p className="text-xs text-gray-500 mt-1">
                Deep dive into Sales, Product Performance, Customer Cohorts, Revenue, Conversion Rates & Abandoned Carts.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full space-y-6">
        {toastMessage && (
          <div className="p-3.5 rounded-2xl bg-[#eaf5ef] border border-[#d2e8db] text-[#2d7a4c] text-xs font-bold flex items-center gap-2 shadow-xs">
            <CheckCircle className="w-4 h-4 shrink-0" /> {toastMessage}
          </div>
        )}

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 border-b border-gray-200 overflow-x-auto pb-2">
          {[
            { id: "sales", label: "Sales Analytics", icon: TrendingUp },
            { id: "products", label: "Product Performance", icon: ShoppingBag },
            { id: "customers", label: "Customer Reports", icon: Users },
            { id: "revenue", label: "Revenue Reports", icon: DollarSign },
            { id: "visitors", label: "Visitor Analytics", icon: Eye },
            { id: "conversion", label: "Conversion Rate", icon: Percent },
            { id: "abandoned", label: "Abandoned Cart Report", icon: ShoppingCart },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold transition-all whitespace-nowrap flex items-center gap-2 ${
                  activeTab === tab.id
                    ? "bg-[#2d7a4c] text-white shadow-xs"
                    : "bg-white text-gray-700 hover:bg-[#eaf5ef] hover:text-[#2d7a4c] border border-gray-200"
                }`}
              >
                <Icon className="w-4 h-4" /> {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab 1: Sales Analytics */}
        {activeTab === "sales" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="bg-white p-5 rounded-3xl border border-gray-100 space-y-2 shadow-2xs">
                <span className="text-xs font-bold text-gray-400 uppercase">Monthly Sales Volume</span>
                <h3 className="text-2xl font-black text-gray-900">$48,920.00</h3>
                <span className="text-[11px] font-bold text-[#2d7a4c] flex items-center gap-1">
                  <ArrowUpRight className="w-3.5 h-3.5" /> +14.2% YoY Growth
                </span>
              </div>

              <div className="bg-white p-5 rounded-3xl border border-gray-100 space-y-2 shadow-2xs">
                <span className="text-xs font-bold text-gray-400 uppercase">Average Order Value (AOV)</span>
                <h3 className="text-2xl font-black text-gray-900">$38.50</h3>
                <span className="text-[11px] font-bold text-[#2d7a4c] flex items-center gap-1">
                  <ArrowUpRight className="w-3.5 h-3.5" /> +5.8% increase
                </span>
              </div>

              <div className="bg-white p-5 rounded-3xl border border-gray-100 space-y-2 shadow-2xs">
                <span className="text-xs font-bold text-gray-400 uppercase">Total Items Delivered</span>
                <h3 className="text-2xl font-black text-gray-900">4,120 Units</h3>
                <span className="text-[11px] font-bold text-blue-600 flex items-center gap-1">
                  <ArrowUpRight className="w-3.5 h-3.5" /> 98.4% Fulfillment Rate
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Product Performance */}
        {activeTab === "products" && (
          <div className="bg-white rounded-3xl border border-gray-100 p-6 space-y-4 shadow-xs">
            <h2 className="text-base font-extrabold text-gray-900 border-b border-gray-100 pb-3">
              Top Selling Products Performance
            </h2>

            <div className="divide-y divide-gray-100 text-xs">
              {PRODUCTS.slice(0, 5).map((prod) => (
                <div key={prod.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img src={prod.image} alt={prod.name} className="w-12 h-12 rounded-xl object-cover border border-gray-100" />
                    <div>
                      <h4 className="font-extrabold text-gray-900">{prod.name}</h4>
                      <span className="text-[10px] text-gray-400">Category: {prod.category} • Rating: {prod.rating}★</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-black text-[#2d7a4c] block">${((prod.price * (prod.stockSold || 28)) / 100).toFixed(2)}</span>
                    <span className="text-[10px] text-gray-500 font-bold">{prod.stockSold || 28} units sold</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Customer Reports */}
        {activeTab === "customers" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-gray-100 space-y-3 shadow-2xs">
              <span className="text-xs font-bold text-gray-400 uppercase">Customer Retention Rate</span>
              <h3 className="text-3xl font-black text-gray-900">68.4%</h3>
              <p className="text-xs text-gray-500">68% of customers place repeat orders within 60 days of initial purchase.</p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-gray-100 space-y-3 shadow-2xs">
              <span className="text-xs font-bold text-gray-400 uppercase">Customer Acquisition Cost (CAC)</span>
              <h3 className="text-3xl font-black text-[#2d7a4c]">$4.20</h3>
              <p className="text-xs text-gray-500">Low acquisition cost via organic search and traditional craft campaigns.</p>
            </div>
          </div>
        )}

        {/* Tab 4: Revenue Reports */}
        {activeTab === "revenue" && (
          <div className="bg-white rounded-3xl border border-gray-100 p-6 space-y-4 shadow-xs max-w-xl">
            <h2 className="text-base font-extrabold text-gray-900 border-b border-gray-100 pb-3">
              Revenue Breakdown by Payment Gateway
            </h2>

            <div className="space-y-3 text-xs">
              <div>
                <div className="flex justify-between font-bold mb-1">
                  <span>bKash Mobile Banking</span>
                  <span className="text-[#2d7a4c]">$58,290.00 (45%)</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-pink-500 rounded-full" style={{ width: "45%" }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-bold mb-1">
                  <span>SSLCommerz Card Gateway</span>
                  <span className="text-[#2d7a4c]">$38,500.00 (30%)</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-[#2d7a4c] rounded-full" style={{ width: "30%" }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-bold mb-1">
                  <span>Nagad Wallet</span>
                  <span className="text-[#2d7a4c]">$19,250.00 (15%)</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-orange-500 rounded-full" style={{ width: "15%" }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-bold mb-1">
                  <span>Cash on Delivery (COD)</span>
                  <span className="text-[#2d7a4c]">$12,410.80 (10%)</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gray-700 rounded-full" style={{ width: "10%" }} />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Visitor Analytics */}
        {activeTab === "visitors" && (
          <div className="bg-white rounded-3xl border border-gray-100 p-6 space-y-4 shadow-xs max-w-xl">
            <h2 className="text-base font-extrabold text-gray-900 border-b border-gray-100 pb-3">
              Web Traffic Channel Breakdown
            </h2>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between font-bold">
                <span>Direct Site Visits</span>
                <span className="text-gray-900">42% (12,450 sessions)</span>
              </div>
              <div className="flex justify-between font-bold">
                <span>Organic Google Search</span>
                <span className="text-gray-900">35% (10,380 sessions)</span>
              </div>
              <div className="flex justify-between font-bold">
                <span>Social Channels (FB / Insta / WhatsApp)</span>
                <span className="text-gray-900">23% (6,810 sessions)</span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 6: Conversion Rate */}
        {activeTab === "conversion" && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="bg-white p-6 rounded-3xl border border-gray-100 space-y-2 shadow-2xs">
              <span className="text-xs font-bold text-gray-400 uppercase">Overall Store Conversion</span>
              <h3 className="text-3xl font-black text-gray-900">3.2%</h3>
              <span className="text-[11px] text-[#2d7a4c] font-bold">+0.4% this week</span>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-gray-100 space-y-2 shadow-2xs">
              <span className="text-xs font-bold text-gray-400 uppercase">Add to Cart Rate</span>
              <h3 className="text-3xl font-black text-blue-600">8.6%</h3>
              <span className="text-[11px] text-blue-600 font-bold">High intent buyers</span>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-gray-100 space-y-2 shadow-2xs">
              <span className="text-xs font-bold text-gray-400 uppercase">Checkout Completion</span>
              <h3 className="text-3xl font-black text-[#2d7a4c]">78.4%</h3>
              <span className="text-[11px] text-[#2d7a4c] font-bold">Low checkout drop-off</span>
            </div>
          </div>
        )}

        {/* Tab 7: Abandoned Cart Report */}
        {activeTab === "abandoned" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-base font-extrabold text-gray-900">Abandoned Cart Recovery Manager</h2>
                <p className="text-xs text-gray-500">142 carts abandoned ($4,280.00 estimated value).</p>
              </div>

              <button
                onClick={() => showNotification("Automated recovery email & SMS dispatched to 142 carts!")}
                className="px-4 py-2 rounded-xl bg-[#2d7a4c] text-white text-xs font-bold flex items-center gap-1 hover:bg-[#23633d]"
              >
                <Send className="w-4 h-4" /> Trigger Auto Recovery Emails
              </button>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 p-6 space-y-3 shadow-xs">
              <div className="flex justify-between items-center text-xs border-b border-gray-100 pb-3">
                <span className="font-bold text-gray-900">Recent Cart Abandoned by Tanvir Hasan</span>
                <span className="font-extrabold text-[#2d7a4c]">$102.50</span>
              </div>
              <div className="flex justify-between items-center text-xs border-b border-gray-100 pb-3">
                <span className="font-bold text-gray-900">Recent Cart Abandoned by Nusrat Jahan</span>
                <span className="font-extrabold text-[#2d7a4c]">$54.60</span>
              </div>
            </div>
          </div>
        )}
      </main>    </div>
  );
}
