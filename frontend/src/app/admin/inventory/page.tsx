"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Boxes,
  ArrowDownRight,
  ArrowUpRight,
  AlertTriangle,
  Sliders,
  Plus,
  Minus,
  Search,
  CheckCircle,
  Clock,
  FileText,
  X,
  Sparkles,
} from "lucide-react";
import { PRODUCTS, Product } from "@/lib/mockData";

export interface StockLog {
  id: string;
  productId: number;
  productName: string;
  sku: string;
  type: "Stock In" | "Stock Out" | "Adjustment";
  qtyChanged: number;
  newStockLevel: number;
  reason: string;
  date: string;
}

export default function AdminInventoryManagementPage() {
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [activeTab, setActiveTab] = useState<"all" | "low-stock" | "logs">("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Audit Logs State
  const [stockLogs, setStockLogs] = useState<StockLog[]>([
    {
      id: "LOG-1092",
      productId: 1,
      productName: "Shoukheen SonicPro ANC Wireless Earbuds",
      sku: "SKU-SHK-101",
      type: "Stock In",
      qtyChanged: +25,
      newStockLevel: 35,
      reason: "Supplier Restock Shipment #892",
      date: "May 12, 2026, 09:30 AM",
    },
    {
      id: "LOG-1091",
      productId: 3,
      productName: "Shoukheen Executive Genuine Leather Laptop Backpack",
      sku: "SKU-SHK-103",
      type: "Stock Out",
      qtyChanged: -2,
      newStockLevel: 12,
      reason: "Fulfilled Customer Order #SHK-481920",
      date: "May 11, 2026, 04:15 PM",
    },
    {
      id: "LOG-1090",
      productId: 6,
      productName: "Hand-Painted Clay Terracotta Royal Tea Set",
      sku: "SKU-SHK-106",
      type: "Adjustment",
      qtyChanged: -1,
      newStockLevel: 4,
      reason: "Damaged in Warehouse Audit",
      date: "May 10, 2026, 11:20 AM",
    },
  ]);

  // Modal State for Stock Action: "stock-in" | "stock-out" | "adjustment"
  const [activeModalProduct, setActiveModalProduct] = useState<Product | null>(null);
  const [modalActionType, setModalActionType] = useState<"Stock In" | "Stock Out" | "Adjustment">("Stock In");
  const [quantityInput, setQuantityInput] = useState<number>(10);
  const [reasonInput, setReasonInput] = useState<string>("Routine Inventory Restock");
  const [toastMessage, setToastMessage] = useState<string>("");

  const showNotification = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3000);
  };

  const handleOpenModal = (product: Product, type: "Stock In" | "Stock Out" | "Adjustment") => {
    setActiveModalProduct(product);
    setModalActionType(type);
    setQuantityInput(type === "Adjustment" ? (product.totalStock || 35) : 10);
    setReasonInput(
      type === "Stock In"
        ? "Supplier Restock Shipment"
        : type === "Stock Out"
        ? "Manual Warehouse Dispatch"
        : "Quarterly Stock Audit Correction"
    );
  };

  const handleExecuteStockAction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeModalProduct) return;

    const currentTotal = activeModalProduct.totalStock || 35;
    const currentSold = activeModalProduct.stockSold || 28;
    const currentRemaining = currentTotal - currentSold;

    let newTotal = currentTotal;
    let delta = 0;

    if (modalActionType === "Stock In") {
      delta = quantityInput;
      newTotal = currentTotal + quantityInput;
    } else if (modalActionType === "Stock Out") {
      delta = -quantityInput;
      newTotal = Math.max(currentSold, currentTotal - quantityInput);
    } else if (modalActionType === "Adjustment") {
      delta = quantityInput - currentRemaining;
      newTotal = currentSold + quantityInput;
    }

    // Update product stock state
    setProducts((prev) =>
      prev.map((p) =>
        p.id === activeModalProduct.id ? { ...p, totalStock: newTotal } : p
      )
    );

    // Create Audit Log Entry
    const newLog: StockLog = {
      id: `LOG-${Math.floor(1000 + Math.random() * 9000)}`,
      productId: activeModalProduct.id,
      productName: activeModalProduct.name,
      sku: activeModalProduct.sku || `SKU-SHK-${activeModalProduct.id}`,
      type: modalActionType,
      qtyChanged: delta,
      newStockLevel: newTotal - currentSold,
      reason: reasonInput,
      date: new Date().toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" }),
    };

    setStockLogs([newLog, ...stockLogs]);
    showNotification(`${modalActionType} of ${Math.abs(delta)} units logged for "${activeModalProduct.name}".`);
    setActiveModalProduct(null);
  };

  const filteredProducts = products.filter((p) => {
    const stockLeft = (p.totalStock || 35) - (p.stockSold || 28);
    const matchesTab = activeTab === "all" || (activeTab === "low-stock" && stockLeft <= 10);
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.category || p.category_name || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.sku && p.sku.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesTab && matchesSearch;
  });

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
            <span className="text-gray-900 font-bold">Inventory Management</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 flex items-center gap-2">
                <Boxes className="w-7 h-7 text-[#2d7a4c]" /> Inventory Control & Restock Manager
              </h1>
              <p className="text-xs text-gray-500 mt-1">
                Manage Stock In, Stock Out, Low Stock alerts, manual Stock Adjustments, and audit history.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Admin Inventory Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full space-y-6">
        {toastMessage && (
          <div className="p-3.5 rounded-2xl bg-[#eaf5ef] border border-[#d2e8db] text-[#2d7a4c] text-xs font-bold flex items-center gap-2 shadow-xs">
            <CheckCircle className="w-4 h-4 shrink-0" /> {toastMessage}
          </div>
        )}

        {/* Tab & Search Bar */}
        <div className="bg-white p-4 rounded-3xl border border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xs">
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all whitespace-nowrap ${
                activeTab === "all"
                  ? "bg-[#2d7a4c] text-white shadow-xs"
                  : "bg-[#f4f6f5] text-gray-700 hover:text-gray-900"
              }`}
            >
              All Inventory Items ({products.length})
            </button>

            <button
              onClick={() => setActiveTab("low-stock")}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
                activeTab === "low-stock"
                  ? "bg-amber-500 text-white shadow-xs"
                  : "bg-amber-50 text-amber-600 hover:bg-amber-100"
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" /> Low Stock Alerts (
              {products.filter((p) => (p.totalStock || 35) - (p.stockSold || 28) <= 10).length})
            </button>

            <button
              onClick={() => setActiveTab("logs")}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
                activeTab === "logs"
                  ? "bg-purple-600 text-white shadow-xs"
                  : "bg-purple-50 text-purple-600 hover:bg-purple-100"
              }`}
            >
              <Clock className="w-3.5 h-3.5" /> Movement Logs ({stockLogs.length})
            </button>
          </div>

          {activeTab !== "logs" && (
            <div className="relative w-full sm:w-64">
              <input
                type="text"
                placeholder="Search SKU, product..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#f4f6f5] border border-gray-200 text-xs font-bold rounded-xl pl-9 pr-3 py-2 text-gray-900 focus:outline-none focus:border-[#2d7a4c]"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          )}
        </div>

        {/* Inventory Items Table */}
        {activeTab !== "logs" ? (
          <div className="bg-white rounded-3xl border border-gray-100 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#f8faf9] text-gray-400 font-black uppercase tracking-wider text-[10px] border-b border-gray-100">
                  <tr>
                    <th className="py-3.5 px-4">Item & SKU</th>
                    <th className="py-3.5 px-4">Category</th>
                    <th className="py-3.5 px-4">Sold Units</th>
                    <th className="py-3.5 px-4">Remaining Inventory</th>
                    <th className="py-3.5 px-4">Stock Status</th>
                    <th className="py-3.5 px-4 text-right">Quick Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 font-medium">
                  {filteredProducts.map((product) => {
                    const total = product.totalStock || 35;
                    const sold = product.stockSold || 28;
                    const remaining = total - sold;

                    return (
                      <tr key={product.id} className="hover:bg-gray-50/80 transition-colors">
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-3">
                            <img src={product.image} alt={product.name} className="w-10 h-10 rounded-xl object-cover border border-gray-100 shrink-0" />
                            <div>
                              <span className="font-extrabold text-gray-900 block line-clamp-1">{product.name}</span>
                              <span className="text-[10px] font-mono text-gray-400">SKU: {product.sku || `SKU-SHK-${product.id}`}</span>
                            </div>
                          </div>
                        </td>

                        <td className="py-3.5 px-4 font-bold text-gray-800 capitalize">
                          {product.category}
                        </td>

                        <td className="py-3.5 px-4 font-semibold text-gray-600">
                          {sold} units
                        </td>

                        <td className="py-3.5 px-4 font-black text-gray-900">
                          {remaining} / {total}
                        </td>

                        <td className="py-3.5 px-4">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                            remaining <= 5
                              ? "bg-red-50 text-red-600 border border-red-200"
                              : remaining <= 10
                              ? "bg-amber-50 text-amber-600 border border-amber-200"
                              : "bg-[#eaf5ef] text-[#2d7a4c]"
                          }`}>
                            {remaining <= 5 ? "Critical Stock" : remaining <= 10 ? "Low Stock" : "Sufficient Stock"}
                          </span>
                        </td>

                        <td className="py-3.5 px-4 text-right space-x-2 whitespace-nowrap">
                          {/* Stock In Button */}
                          <button
                            onClick={() => handleOpenModal(product, "Stock In")}
                            className="px-2.5 py-1.5 rounded-xl bg-[#eaf5ef] hover:bg-[#2d7a4c] text-[#2d7a4c] hover:text-white transition-all text-xs font-bold inline-flex items-center gap-1"
                          >
                            <ArrowUpRight className="w-3.5 h-3.5" /> Stock In
                          </button>

                          {/* Stock Out Button */}
                          <button
                            onClick={() => handleOpenModal(product, "Stock Out")}
                            className="px-2.5 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-600 text-amber-700 hover:text-white transition-all text-xs font-bold inline-flex items-center gap-1"
                          >
                            <ArrowDownRight className="w-3.5 h-3.5" /> Stock Out
                          </button>

                          {/* Adjustment Button */}
                          <button
                            onClick={() => handleOpenModal(product, "Adjustment")}
                            className="px-2.5 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-600 text-purple-700 hover:text-white transition-all text-xs font-bold inline-flex items-center gap-1"
                          >
                            <Sliders className="w-3.5 h-3.5" /> Adjust
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          /* Movement Audit Logs View */
          <div className="bg-white rounded-3xl border border-gray-100 shadow-xs overflow-hidden">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-gray-900">Inventory Movement & Restock Audit Trail</h2>
              <span className="text-xs font-bold text-gray-400">Total Entries: {stockLogs.length}</span>
            </div>

            <div className="divide-y divide-gray-100 text-xs">
              {stockLogs.map((log) => (
                <div key={log.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-gray-50/80 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-2xl ${
                      log.type === "Stock In"
                        ? "bg-[#eaf5ef] text-[#2d7a4c]"
                        : log.type === "Stock Out"
                        ? "bg-amber-50 text-amber-600"
                        : "bg-purple-50 text-purple-600"
                    }`}>
                      {log.type === "Stock In" ? (
                        <ArrowUpRight className="w-5 h-5" />
                      ) : log.type === "Stock Out" ? (
                        <ArrowDownRight className="w-5 h-5" />
                      ) : (
                        <Sliders className="w-5 h-5" />
                      )}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-gray-900">{log.productName}</span>
                        <span className="text-[10px] font-mono text-gray-400">({log.sku})</span>
                      </div>
                      <p className="text-[11px] text-gray-500 font-medium">{log.reason}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-6 text-right">
                    <div>
                      <span className={`font-black text-sm block ${
                        log.qtyChanged > 0 ? "text-[#2d7a4c]" : "text-rose-600"
                      }`}>
                        {log.qtyChanged > 0 ? `+${log.qtyChanged}` : log.qtyChanged} Units
                      </span>
                      <span className="text-[10px] text-gray-400">New Balance: {log.newStockLevel}</span>
                    </div>

                    <span className="text-[10px] text-gray-400 font-medium">{log.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Stock Action Modal */}
      {activeModalProduct && (
        <div className="fixed inset-0 z-50 bg-gray-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-4 shadow-2xl relative border border-gray-100">
            <button
              onClick={() => setActiveModalProduct(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-900"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1 border-b border-gray-100 pb-3">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#2d7a4c]">
                {modalActionType} Control
              </span>
              <h2 className="text-base font-black text-gray-900">{activeModalProduct.name}</h2>
              <span className="text-xs text-gray-400 font-mono">Current Available Stock: {(activeModalProduct.totalStock || 35) - (activeModalProduct.stockSold || 28)} units</span>
            </div>

            <form onSubmit={handleExecuteStockAction} className="space-y-4 text-xs font-medium">
              <div>
                <label className="block text-gray-700 font-bold mb-1">
                  {modalActionType === "Adjustment" ? "New Absolute Remaining Quantity *" : "Quantity to Adjust *"}
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  value={quantityInput}
                  onChange={(e) => setQuantityInput(parseInt(e.target.value, 10) || 0)}
                  className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 font-black text-sm rounded-xl px-3.5 py-2.5"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">Reason / Reference Notes *</label>
                <input
                  type="text"
                  required
                  value={reasonInput}
                  onChange={(e) => setReasonInput(e.target.value)}
                  placeholder="e.g. Supplier restock invoice #892"
                  className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveModalProduct(null)}
                  className="px-5 py-2.5 rounded-full border border-gray-300 bg-white text-gray-700 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#2d7a4c] hover:bg-[#23633d] text-white font-extrabold shadow-md"
                >
                  Confirm {modalActionType}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}    </div>
  );
}
