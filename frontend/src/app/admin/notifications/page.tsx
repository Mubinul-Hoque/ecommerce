"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Bell,
  Mail,
  Truck,
  CheckCircle2,
  KeyRound,
  MessageSquare,
  AlertTriangle,
  Send,
  Eye,
  CheckCircle,
  X,
  FileText,
} from "lucide-react";
import {
  generateOrderConfirmationEmail,
  generateShippingUpdateEmail,
  generateDeliveryConfirmationEmail,
  generatePasswordResetEmail,
  generateContactFormEmail,
  generateLowStockAlertEmail,
  dispatchNotification,
} from "@/lib/notifications";

export default function AdminNotificationsPage() {
  const [activeTemplate, setActiveTemplate] = useState<
    "order_confirmation" | "shipping_update" | "delivery_confirmation" | "password_reset" | "contact_form" | "low_stock_alert"
  >("order_confirmation");

  const [testEmail, setTestEmail] = useState("customer@example.com");
  const [toastMessage, setToastMessage] = useState("");
  const [previewModalOpen, setPreviewModalOpen] = useState(false);

  const showNotification = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3000);
  };

  const handleTestDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    dispatchNotification({
      type: activeTemplate,
      recipientEmail: testEmail,
      data: {
        orderId: "SHK-582910",
        customerName: "Tanvir Hasan",
        shippingAddress: "House 42, Road 11, Banani, Dhaka",
        totalAmount: "$36.23",
        paymentMethod: "bKash Direct Merchant",
        items: [{ name: "Shoukheen SonicPro ANC Wireless Earbuds", qty: 1, price: "$34.50" }],
        courierName: "Steadfast Express",
        trackingNumber: "STD-9810293",
        estimatedDelivery: "Tomorrow by 5:00 PM",
        resetLink: "https://shoukheen.com.bd/auth/reset-password?token=XYZ99",
        senderName: "Tanvir Hasan",
        senderEmail: "tanvir@example.com",
        phone: "01700000000",
        message: "Inquiry regarding bulk order discount for Nakshi Kantha silk duvets.",
        productName: "Shoukheen FitWatch Ultra AMOLED Display",
        sku: "SKU-SHK-105",
        remainingStock: 3,
      },
    });

    showNotification(`Test notification (${activeTemplate}) sent to ${testEmail}!`);
  };

  // Get Active Template HTML Preview
  const getTemplateHTML = () => {
    switch (activeTemplate) {
      case "order_confirmation":
        return generateOrderConfirmationEmail({
          orderId: "SHK-582910",
          customerName: "Tanvir Hasan",
          shippingAddress: "House 42, Road 11, Banani, Dhaka",
          totalAmount: "$36.23",
          paymentMethod: "bKash Direct Merchant",
          items: [{ name: "Shoukheen SonicPro ANC Wireless Earbuds", qty: 1, price: "$34.50" }],
        });
      case "shipping_update":
        return generateShippingUpdateEmail({
          orderId: "SHK-582910",
          customerName: "Tanvir Hasan",
          courierName: "Steadfast Express Courier",
          trackingNumber: "STD-9810293",
          estimatedDelivery: "Tomorrow by 5:00 PM",
        });
      case "delivery_confirmation":
        return generateDeliveryConfirmationEmail({
          orderId: "SHK-582910",
          customerName: "Tanvir Hasan",
        });
      case "password_reset":
        return generatePasswordResetEmail({
          resetLink: "https://shoukheen.com.bd/auth/reset-password?token=XYZ99",
        });
      case "contact_form":
        return generateContactFormEmail({
          senderName: "Tanvir Hasan",
          senderEmail: "tanvir@example.com",
          phone: "01700000000",
          message: "Inquiry regarding bulk order discount for Nakshi Kantha silk duvets.",
        });
      case "low_stock_alert":
        return generateLowStockAlertEmail({
          productName: "Shoukheen FitWatch Ultra AMOLED Display",
          sku: "SKU-SHK-105",
          remainingStock: 3,
        });
      default:
        return "";
    }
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
            <span className="text-gray-900 font-bold">Notifications Center</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 flex items-center gap-2">
                <Bell className="w-7 h-7 text-[#2d7a4c]" /> Notification & Email Template Suite
              </h1>
              <p className="text-xs text-gray-500 mt-1">
                Preview, customize, and test automated emails & SMS alerts for order updates, inventory, and customer messages.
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

        {/* Template Selector Bar */}
        <div className="flex items-center gap-2 border-b border-gray-200 overflow-x-auto pb-2">
          {[
            { id: "order_confirmation", label: "Order Confirmation Email", icon: Mail },
            { id: "shipping_update", label: "Shipping Update Notification", icon: Truck },
            { id: "delivery_confirmation", label: "Delivery Confirmation", icon: CheckCircle2 },
            { id: "password_reset", label: "Password Reset Email", icon: KeyRound },
            { id: "contact_form", label: "Contact Form Alert", icon: MessageSquare },
            { id: "low_stock_alert", label: "Low Stock Warehouse Alert", icon: AlertTriangle },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTemplate(tab.id as any)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold transition-all whitespace-nowrap flex items-center gap-2 ${
                  activeTemplate === tab.id
                    ? "bg-[#2d7a4c] text-white shadow-xs"
                    : "bg-white text-gray-700 hover:bg-[#eaf5ef] hover:text-[#2d7a4c] border border-gray-200"
                }`}
              >
                <Icon className="w-4 h-4" /> {tab.label}
              </button>
            );
          })}
        </div>

        {/* Live Email Template Preview & Test Dispatch Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Live HTML Preview Box */}
          <div className="lg:col-span-8 bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 space-y-4 shadow-xs">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h2 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
                <Eye className="w-5 h-5 text-[#2d7a4c]" /> Live HTML Email Template Preview
              </h2>
              <span className="text-[10px] font-mono font-bold text-gray-400 uppercase">HTML 5 Responsive Template</span>
            </div>

            <div
              className="p-4 bg-gray-50 border border-gray-200 rounded-2xl overflow-x-auto min-h-[350px]"
              dangerouslySetInnerHTML={{ __html: getTemplateHTML() }}
            />
          </div>

          {/* Right Column: Dispatch Test Notification Form */}
          <div className="lg:col-span-4 bg-white rounded-3xl border border-gray-100 p-6 space-y-4 shadow-xs sticky top-24">
            <h2 className="text-base font-extrabold text-gray-900 border-b border-gray-100 pb-3">
              Dispatch Test Notification
            </h2>

            <form onSubmit={handleTestDispatch} className="space-y-4 text-xs font-medium">
              <div>
                <label className="block text-gray-700 font-bold mb-1">Active Template</label>
                <span className="font-extrabold text-[#2d7a4c] block capitalize">
                  {activeTemplate.replace(/_/g, " ")}
                </span>
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">Test Recipient Email *</label>
                <input
                  type="email"
                  required
                  value={testEmail}
                  onChange={(e) => setTestEmail(e.target.value)}
                  className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5 font-bold"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-2xl bg-[#2d7a4c] hover:bg-[#23633d] text-white font-extrabold text-xs shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" /> Send Test Notification
              </button>
            </form>
          </div>
        </div>
      </main>    </div>
  );
}
