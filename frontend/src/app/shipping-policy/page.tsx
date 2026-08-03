import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function ShippingPolicyPage() {
  return (
    <div className="min-h-screen bg-[#f8faf9] flex flex-col text-gray-900">
      <Header />
      <div className="bg-white border-b border-gray-100 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-2">
          <h1 className="text-3xl font-black text-gray-900">Shipping & Delivery Policy</h1>
          <p className="text-xs text-gray-500">Nationwide Express Courier Coverage across Bangladesh</p>
        </div>
      </div>
      <main className="max-w-4xl mx-auto px-4 py-12 flex-1 w-full space-y-6 text-xs text-gray-700 leading-relaxed">
        <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 space-y-4 shadow-2xs">
          <h2 className="text-base font-extrabold text-gray-900">1. Delivery Timelines</h2>
          <p>• <strong>Inside Dhaka Metro:</strong> Delivered within 24 - 48 Hours.</p>
          <p>• <strong>Outside Dhaka (Nationwide 64 Districts):</strong> Delivered within 2 - 3 Business Days via Steadfast / Paperfly Express.</p>
          
          <h2 className="text-base font-extrabold text-gray-900 pt-2">2. Shipping Charges</h2>
          <p>Free Express Shipping is granted on all orders over $50 / ৳2,500. Standard shipping fee of $5.00 applies to orders below $50.</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
