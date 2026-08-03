"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Package,
  Clock,
  CheckCircle,
  Truck,
  XCircle,
  RefreshCw,
  RotateCcw,
  FileText,
  Printer,
  Search,
  Filter,
  Eye,
  ChevronDown,
  Building,
  MapPin,
  Barcode,
  ArrowLeft,
} from "lucide-react";

export interface AdminOrder {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
  city: string;
  date: string;
  status: "New" | "Processing" | "Shipped" | "Delivered" | "Cancelled" | "Refunded" | "Return Request";
  paymentGateway: "SSLCommerz" | "bKash" | "Nagad" | "Cash on Delivery";
  transactionId: string;
  items: { name: string; sku: string; qty: number; unitPrice: number }[];
  subtotal: number;
  shippingFee: number;
  tax: number;
  total: number;
  returnReason?: string;
}

const MOCK_ADMIN_ORDERS: AdminOrder[] = [
  {
    id: "SHK-582910",
    customerName: "Tanvir Hasan",
    customerEmail: "tanvir.hasan@example.com",
    customerPhone: "01700000000",
    shippingAddress: "House 42, Road 11, Block D, Banani",
    city: "Dhaka",
    date: "May 12, 2026, 10:30 AM",
    status: "New",
    paymentGateway: "bKash",
    transactionId: "BKASH-TRX-582910",
    items: [{ name: "Shoukheen SonicPro ANC Wireless Earbuds", sku: "SKU-SHK-101", qty: 1, unitPrice: 34.5 }],
    subtotal: 34.5,
    shippingFee: 0,
    tax: 1.73,
    total: 36.23,
  },
  {
    id: "SHK-481920",
    customerName: "Nusrat Jahan",
    customerEmail: "nusrat.jahan@example.com",
    customerPhone: "01811111111",
    shippingAddress: "GEC Circle, Nasirabad",
    city: "Chittagong",
    date: "May 11, 2026, 03:15 PM",
    status: "Processing",
    paymentGateway: "SSLCommerz",
    transactionId: "SSL-TXN-481920",
    items: [{ name: "Handcrafted Nakshi Kantha Premium Silk Duvet", sku: "SKU-SHK-102", qty: 1, unitPrice: 52.0 }],
    subtotal: 52.0,
    shippingFee: 0,
    tax: 2.6,
    total: 54.6,
  },
  {
    id: "SHK-392019",
    customerName: "Mahmudur Rahman",
    customerEmail: "mahmudur@example.com",
    customerPhone: "01922222222",
    shippingAddress: "Zindabazar, Sylhet City",
    city: "Sylhet",
    date: "May 10, 2026, 06:45 PM",
    status: "Shipped",
    paymentGateway: "Nagad",
    transactionId: "NAGAD-TRX-392019",
    items: [{ name: "Shoukheen Executive Genuine Leather Laptop Backpack", sku: "SKU-SHK-103", qty: 1, unitPrice: 68.0 }],
    subtotal: 68.0,
    shippingFee: 0,
    tax: 3.4,
    total: 71.4,
  },
  {
    id: "SHK-281902",
    customerName: "Sultana Razia",
    customerEmail: "sultana@example.com",
    customerPhone: "01633333333",
    shippingAddress: "Shaheb Bazar, Rajshahi",
    city: "Rajshahi",
    date: "May 08, 2026, 11:20 AM",
    status: "Delivered",
    paymentGateway: "Cash on Delivery",
    transactionId: "COD-AUTH-281902",
    items: [{ name: "Hand-Painted Clay Terracotta Royal Tea Set", sku: "SKU-SHK-106", qty: 1, unitPrice: 29.5 }],
    subtotal: 29.5,
    shippingFee: 5.0,
    tax: 1.48,
    total: 35.98,
  },
  {
    id: "SHK-192038",
    customerName: "Ariful Islam",
    customerEmail: "arif@example.com",
    customerPhone: "01544444444",
    shippingAddress: "Agrabad C/A",
    city: "Chittagong",
    date: "May 06, 2026, 09:10 AM",
    status: "Return Request",
    paymentGateway: "bKash",
    transactionId: "BKASH-TRX-192038",
    items: [{ name: "Bespoke Antique Brass Carved Table Lamp", sku: "SKU-SHK-104", qty: 1, unitPrice: 42.0 }],
    subtotal: 42.0,
    shippingFee: 0,
    tax: 2.1,
    total: 44.1,
    returnReason: "Item size slightly larger than expected for nightstand.",
  },
  {
    id: "SHK-102938",
    customerName: "Farhana Yasmin",
    customerEmail: "farhana@example.com",
    customerPhone: "01355555555",
    shippingAddress: "Dhanmondi 27",
    city: "Dhaka",
    date: "May 04, 2026, 04:30 PM",
    status: "Cancelled",
    paymentGateway: "SSLCommerz",
    transactionId: "SSL-TXN-102938",
    items: [{ name: "Shoukheen FitWatch Ultra AMOLED Display", sku: "SKU-SHK-105", qty: 1, unitPrice: 48.9 }],
    subtotal: 48.9,
    shippingFee: 0,
    tax: 2.45,
    total: 51.35,
  },
  {
    id: "SHK-092817",
    customerName: "Kabir Hossain",
    customerEmail: "kabir@example.com",
    customerPhone: "01766666666",
    shippingAddress: "Uttara Sector 7",
    city: "Dhaka",
    date: "May 01, 2026, 01:15 PM",
    status: "Refunded",
    paymentGateway: "Nagad",
    transactionId: "NAGAD-TRX-092817",
    items: [{ name: "Royal Heritage Kundan & Pearl Choker Set", sku: "SKU-SHK-107", qty: 1, unitPrice: 36.0 }],
    subtotal: 36.0,
    shippingFee: 0,
    tax: 1.8,
    total: 37.8,
  },
];

export default function OrderManagementPage() {
  const [orders, setOrders] = useState<AdminOrder[]>(MOCK_ADMIN_ORDERS);
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Modal states for Invoice, Shipping Management, & Refund Management
  const [activeInvoiceOrder, setActiveInvoiceOrder] = useState<AdminOrder | null>(null);
  const [activeLabelOrder, setActiveLabelOrder] = useState<AdminOrder | null>(null);
  const [activeShippingOrder, setActiveShippingOrder] = useState<AdminOrder | null>(null);
  const [activeRefundOrder, setActiveRefundOrder] = useState<AdminOrder | null>(null);

  // Shipping Form State
  const [shippingProvider, setShippingProvider] = useState("Steadfast Express");
  const [trackingNumber, setTrackingNumber] = useState("STD-9810293");

  // Refund Form State
  const [refundMethod, setRefundMethod] = useState("bKash Merchant Refund");
  const [refundTxnId, setRefundTxnId] = useState("REF-BKASH-881920");
  const [refundReason, setRefundReason] = useState("Customer requested return & refund.");

  // Status Change Handler
  const handleStatusChange = (orderId: string, newStatus: AdminOrder["status"]) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
  };

  // Filter Logic
  const filteredOrders = orders.filter((order) => {
    const matchesStatus = statusFilter === "All" || order.status === statusFilter;
    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.transactionId.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="flex-1 overflow-y-auto bg-[#f8faf9]">
      {/* Header Banner */}
      <div className="bg-white border-b border-gray-100 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 mb-1">
            <Link href="/" className="hover:text-[#2d7a4c]">Home</Link>
            <span>/</span>
            <span className="text-gray-900 font-bold">Admin Management</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 flex items-center gap-2">
                <Package className="w-7 h-7 text-[#2d7a4c]" /> Order Management Suite
              </h1>
              <p className="text-xs text-gray-500 mt-1">
                Manage order fulfillment lifecycle, status updates, invoices, shipping labels, and return requests.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <input
                type="text"
                placeholder="Search order ID, customer..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 text-xs rounded-full pl-4 pr-9 py-2.5 focus:outline-none focus:border-[#2d7a4c]"
              />
              <Search className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Admin Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full space-y-6">
        {/* Status Filter Tabs Bar */}
        <div className="flex items-center gap-4 overflow-x-auto pt-3 pb-2 px-1 border-b border-gray-200">
          {[
            "All",
            "New",
            "Processing",
            "Shipped",
            "Delivered",
            "Cancelled",
            "Refunded",
            "Return Request",
          ].map((tab) => {
            const count =
              tab === "All"
                ? orders.length
                : orders.filter((o) => o.status === tab).length;

            return (
              <button
                key={tab}
                onClick={() => setStatusFilter(tab)}
                className={`relative px-4 py-2 rounded-2xl text-xs font-bold transition-all whitespace-nowrap flex items-center ${
                  statusFilter === tab
                    ? "bg-[#2d7a4c] text-white shadow-xs"
                    : "bg-white text-gray-700 hover:bg-[#eaf5ef] hover:text-[#2d7a4c] border border-gray-200"
                }`}
              >
                <span>{tab === "All" ? "All Orders" : `${tab} Orders`}</span>
                <span
                  className={`absolute -top-2.5 -right-2 px-2 py-0.5 rounded-full text-[10px] font-extrabold shadow-sm border-2 border-white ${
                    statusFilter === tab
                      ? "bg-[#0f2419] text-white"
                      : "bg-[#2d7a4c] text-white"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Orders Table */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#f8faf9] text-gray-400 font-black uppercase tracking-wider text-[10px] border-b border-gray-100">
                <tr>
                  <th className="py-3.5 px-4">Order ID & Date</th>
                  <th className="py-3.5 px-4">Customer Info</th>
                  <th className="py-3.5 px-4">Payment Method</th>
                  <th className="py-3.5 px-4">Items / Total</th>
                  <th className="py-3.5 px-4">Status & Update</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium">
                {filteredOrders.length > 0 ? (
                  filteredOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50/80 transition-colors">
                      {/* Order ID & Date */}
                      <td className="py-4 px-4 space-y-1">
                        <span className="font-extrabold text-gray-900 block text-xs">{order.id}</span>
                        <span className="text-[10px] text-gray-400">{order.date}</span>
                      </td>

                      {/* Customer Info */}
                      <td className="py-4 px-4 space-y-1">
                        <span className="font-bold text-gray-900 block">{order.customerName}</span>
                        <span className="text-[10px] text-gray-500 block">{order.customerPhone}</span>
                        <span className="text-[10px] text-gray-400 block">{order.city}</span>
                      </td>

                      {/* Payment Method */}
                      <td className="py-4 px-4 space-y-1">
                        <span className="font-bold text-[#2d7a4c] block">{order.paymentGateway}</span>
                        <span className="text-[10px] font-mono text-gray-400 block">{order.transactionId}</span>
                      </td>

                      {/* Items / Total */}
                      <td className="py-4 px-4 space-y-1">
                        <span className="font-extrabold text-gray-900 block">${order.total.toFixed(2)}</span>
                        <span className="text-[10px] text-gray-500 block line-clamp-1">
                          {order.items.map((i) => i.name).join(", ")}
                        </span>
                      </td>

                      {/* Status & Update Dropdown */}
                      <td className="py-4 px-4 space-y-2">
                        <select
                          value={order.status}
                          onChange={(e) =>
                            handleStatusChange(order.id, e.target.value as AdminOrder["status"])
                          }
                          className="bg-[#f4f6f5] border border-gray-200 text-gray-900 text-xs font-bold rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-[#2d7a4c] cursor-pointer"
                        >
                          <option value="New">New</option>
                          <option value="Processing">Processing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                          <option value="Refunded">Refunded</option>
                          <option value="Return Request">Return Request</option>
                        </select>

                        {order.status === "Return Request" && order.returnReason && (
                          <p className="text-[10px] text-rose-500 font-semibold italic">
                            Reason: {order.returnReason}
                          </p>
                        )}
                      </td>

                      {/* Actions (Invoice, Shipping Label, Shipping Manage, Refund Manage) */}
                      <td className="py-4 px-4 text-right space-x-1.5 whitespace-nowrap">
                        <button
                          onClick={() => setActiveInvoiceOrder(order)}
                          className="px-2.5 py-1.5 rounded-xl border border-gray-200 bg-white hover:bg-[#eaf5ef] text-gray-700 hover:text-[#2d7a4c] transition-all text-xs font-bold inline-flex items-center gap-1"
                          title="Print Invoice"
                        >
                          <FileText className="w-3.5 h-3.5" /> Invoice
                        </button>

                        <button
                          onClick={() => setActiveShippingOrder(order)}
                          className="px-2.5 py-1.5 rounded-xl border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white transition-all text-xs font-bold inline-flex items-center gap-1"
                          title="Manage Shipping & Tracking"
                        >
                          <Truck className="w-3.5 h-3.5" /> Ship
                        </button>

                        <button
                          onClick={() => setActiveRefundOrder(order)}
                          className="px-2.5 py-1.5 rounded-xl border border-purple-200 bg-purple-50 text-purple-700 hover:bg-purple-600 hover:text-white transition-all text-xs font-bold inline-flex items-center gap-1"
                          title="Process Refund"
                        >
                          <RotateCcw className="w-3.5 h-3.5" /> Refund
                        </button>

                        <button
                          onClick={() => setActiveLabelOrder(order)}
                          className="px-2.5 py-1.5 rounded-xl bg-[#2d7a4c] hover:bg-[#23633d] text-white transition-all text-xs font-bold inline-flex items-center gap-1 shadow-xs"
                          title="Print Label"
                        >
                          <Printer className="w-3.5 h-3.5" /> Label
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-xs text-gray-500 italic">
                      No orders found under "{statusFilter}" status.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Printable Invoice Modal */}
      {activeInvoiceOrder && (
        <div className="fixed inset-0 z-50 bg-gray-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto space-y-6 shadow-2xl relative border border-gray-100">
            <button
              onClick={() => setActiveInvoiceOrder(null)}
              className="absolute top-4 right-4 p-2 rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-900"
            >
              ✕
            </button>

            {/* Printable Invoice Header */}
            <div className="flex items-center justify-between border-b border-gray-200 pb-4">
              <div>
                <h2 className="text-2xl font-black text-gray-900">TAX INVOICE</h2>
                <p className="text-xs text-gray-500">Shoukheen Bangladesh Ltd. • Tax Reg: #109283-BD</p>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold text-[#2d7a4c] block">INVOICE NO: #{activeInvoiceOrder.id}</span>
                <span className="text-[10px] text-gray-400">{activeInvoiceOrder.date}</span>
              </div>
            </div>

            {/* Customer & Billing Metadata */}
            <div className="grid grid-cols-2 gap-4 text-xs font-medium border-b border-gray-100 pb-4">
              <div>
                <span className="text-[10px] font-black uppercase text-gray-400 block">Billed To:</span>
                <strong className="text-gray-900 block">{activeInvoiceOrder.customerName}</strong>
                <p className="text-gray-600">{activeInvoiceOrder.shippingAddress}, {activeInvoiceOrder.city}</p>
                <p className="text-gray-500">Phone: {activeInvoiceOrder.customerPhone}</p>
              </div>
              <div>
                <span className="text-[10px] font-black uppercase text-gray-400 block">Payment Information:</span>
                <strong className="text-[#2d7a4c] block">{activeInvoiceOrder.paymentGateway}</strong>
                <p className="font-mono text-gray-600">Txn ID: {activeInvoiceOrder.transactionId}</p>
                <p className="text-gray-500">Status: {activeInvoiceOrder.status}</p>
              </div>
            </div>

            {/* Items Table */}
            <table className="w-full text-xs text-left border border-gray-100 rounded-xl overflow-hidden">
              <thead className="bg-[#f8faf9] text-gray-400 font-bold uppercase text-[10px]">
                <tr>
                  <th className="p-3">Item Description</th>
                  <th className="p-3">SKU</th>
                  <th className="p-3">Qty</th>
                  <th className="p-3 text-right">Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {activeInvoiceOrder.items.map((item, idx) => (
                  <tr key={idx}>
                    <td className="p-3 font-bold text-gray-900">{item.name}</td>
                    <td className="p-3 font-mono text-gray-500">{item.sku}</td>
                    <td className="p-3 font-semibold">{item.qty}</td>
                    <td className="p-3 font-extrabold text-right">${(item.unitPrice * item.qty).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Totals */}
            <div className="space-y-1.5 text-xs text-right font-semibold pt-2">
              <div className="flex justify-between max-w-xs ml-auto">
                <span className="text-gray-500">Subtotal:</span>
                <span className="text-gray-900">${activeInvoiceOrder.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between max-w-xs ml-auto">
                <span className="text-gray-500">Shipping:</span>
                <span className="text-gray-900">${activeInvoiceOrder.shippingFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between max-w-xs ml-auto">
                <span className="text-gray-500">5% Tax:</span>
                <span className="text-gray-900">${activeInvoiceOrder.tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between max-w-xs ml-auto text-base font-black text-[#2d7a4c] pt-2 border-t border-gray-200">
                <span>Grand Total:</span>
                <span>${activeInvoiceOrder.total.toFixed(2)}</span>
              </div>
            </div>

            {/* Print Action */}
            <div className="pt-4 flex justify-end gap-3">
              <button
                onClick={() => typeof window !== "undefined" && window.print()}
                className="px-6 py-2.5 rounded-full bg-[#2d7a4c] text-white font-bold text-xs shadow-md hover:bg-[#23633d] flex items-center gap-1.5"
              >
                <Printer className="w-4 h-4" /> Print Tax Invoice
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Printable Shipping Label Modal */}
      {activeLabelOrder && (
        <div className="fixed inset-0 z-50 bg-gray-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-6 shadow-2xl relative border-2 border-gray-900">
            <button
              onClick={() => setActiveLabelOrder(null)}
              className="absolute top-4 right-4 p-2 rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-900"
            >
              ✕
            </button>

            {/* Shipping Label Box */}
            <div className="space-y-4 text-xs font-medium">
              <div className="flex items-center justify-between border-b-2 border-gray-900 pb-3">
                <h3 className="text-xl font-black text-gray-900">SHOUKHEEN EXPRESS</h3>
                <span className="text-xs font-bold uppercase tracking-wider bg-gray-900 text-white px-2 py-0.5 rounded">
                  PRIORITY AIR
                </span>
              </div>

              {/* Courier Barcode Placeholder */}
              <div className="p-3 bg-gray-100 rounded-xl text-center space-y-1 border border-gray-300">
                <Barcode className="w-full h-12 mx-auto" />
                <span className="text-[10px] font-mono font-bold tracking-widest text-gray-800">
                  *{activeLabelOrder.id}*
                </span>
              </div>

              {/* Sender & Receiver Address */}
              <div className="grid grid-cols-2 gap-4 border-b border-gray-200 pb-3">
                <div>
                  <span className="text-[10px] font-black uppercase text-gray-400 block">FROM:</span>
                  <strong className="text-gray-900 block">Shoukheen Central Hub</strong>
                  <p className="text-[11px] text-gray-600">Plot 14, Tejgaon I/A, Dhaka-1208</p>
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase text-gray-400 block">SHIP TO:</span>
                  <strong className="text-gray-900 block">{activeLabelOrder.customerName}</strong>
                  <p className="text-[11px] text-gray-600">{activeLabelOrder.shippingAddress}, {activeLabelOrder.city}</p>
                  <p className="text-[11px] text-gray-600">Ph: {activeLabelOrder.customerPhone}</p>
                </div>
              </div>

              <div className="flex justify-between items-center text-xs font-bold">
                <span>Payment: <strong className="text-[#2d7a4c]">{activeLabelOrder.paymentGateway}</strong></span>
                <span>Pkg Wt: <strong>0.85 KG</strong></span>
              </div>
            </div>

            {/* Print Action */}
            <div className="pt-2 flex justify-end gap-3">
              <button
                onClick={() => typeof window !== "undefined" && window.print()}
                className="w-full py-3 rounded-full bg-gray-900 text-white font-bold text-xs shadow-md hover:bg-gray-800 flex items-center justify-center gap-1.5"
              >
                <Printer className="w-4 h-4" /> Print Shipping Label
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Shipping Management Modal */}
      {activeShippingOrder && (
        <div className="fixed inset-0 z-50 bg-gray-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-4 shadow-2xl relative border border-gray-100">
            <button
              onClick={() => setActiveShippingOrder(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-900"
            >
              ✕
            </button>

            <div className="space-y-1 border-b border-gray-100 pb-3">
              <span className="text-[10px] font-black uppercase text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                Courier Dispatch
              </span>
              <h2 className="text-lg font-black text-gray-900">Manage Order Shipping</h2>
              <p className="text-xs text-gray-500 font-medium">Order #{activeShippingOrder.id} • {activeShippingOrder.customerName}</p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleStatusChange(activeShippingOrder.id, "Shipped");
                setActiveShippingOrder(null);
              }}
              className="space-y-4 text-xs font-medium"
            >
              <div>
                <label className="block text-gray-700 font-bold mb-1">Select Courier Partner *</label>
                <select
                  value={shippingProvider}
                  onChange={(e) => setShippingProvider(e.target.value)}
                  className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 font-bold rounded-xl px-3 py-2.5"
                >
                  <option value="Steadfast Express">Steadfast Courier (BD Nationwide)</option>
                  <option value="Paperfly Express">Paperfly Express Doorstep</option>
                  <option value="Pathao Express">Pathao Logistics Express</option>
                  <option value="RedX Courier">RedX Logistics</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">Waybill / Tracking Reference No *</label>
                <input
                  type="text"
                  required
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 font-mono font-bold rounded-xl px-3 py-2.5"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setActiveShippingOrder(null)}
                  className="px-4 py-2 rounded-full border border-gray-300 bg-white font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-md"
                >
                  Update & Mark Shipped
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Refund Management Modal */}
      {activeRefundOrder && (
        <div className="fixed inset-0 z-50 bg-gray-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-4 shadow-2xl relative border border-gray-100">
            <button
              onClick={() => setActiveRefundOrder(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-900"
            >
              ✕
            </button>

            <div className="space-y-1 border-b border-gray-100 pb-3">
              <span className="text-[10px] font-black uppercase text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full">
                Financial Refund Reversal
              </span>
              <h2 className="text-lg font-black text-gray-900">Process Customer Refund</h2>
              <p className="text-xs text-gray-500 font-medium">
                Order #{activeRefundOrder.id} • Refundable Amount: <strong className="text-[#2d7a4c]">${activeRefundOrder.total.toFixed(2)}</strong>
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleStatusChange(activeRefundOrder.id, "Refunded");
                setActiveRefundOrder(null);
              }}
              className="space-y-4 text-xs font-medium"
            >
              <div>
                <label className="block text-gray-700 font-bold mb-1">Refund Disbursement Method *</label>
                <select
                  value={refundMethod}
                  onChange={(e) => setRefundMethod(e.target.value)}
                  className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 font-bold rounded-xl px-3 py-2.5"
                >
                  <option value="bKash Merchant Refund">bKash Direct Merchant Reversal</option>
                  <option value="Nagad Merchant Refund">Nagad Direct Wallet Refund</option>
                  <option value="SSLCommerz Gateway Reversal">SSLCommerz Automated Card Refund</option>
                  <option value="Bank Wire Transfer">Bank Account Wire Transfer</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">Refund Transaction Reference ID *</label>
                <input
                  type="text"
                  required
                  value={refundTxnId}
                  onChange={(e) => setRefundTxnId(e.target.value)}
                  className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 font-mono font-bold rounded-xl px-3 py-2.5"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">Reason for Refund *</label>
                <textarea
                  rows={2}
                  required
                  value={refundReason}
                  onChange={(e) => setRefundReason(e.target.value)}
                  className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl p-3"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setActiveRefundOrder(null)}
                  className="px-4 py-2 rounded-full border border-gray-300 bg-white font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-purple-600 hover:bg-purple-700 text-white font-bold shadow-md"
                >
                  Confirm & Process Refund
                </button>
              </div>
            </form>
          </div>
        </div>
      )}    </div>
  );
}
