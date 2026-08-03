import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function ReturnPolicyPage() {
  return (
    <div className="min-h-screen bg-[#f8faf9] flex flex-col text-gray-900">
      <Header />
      <div className="bg-white border-b border-gray-100 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-2">
          <h1 className="text-3xl font-black text-gray-900">Return & Refund Policy</h1>
          <p className="text-xs text-gray-500">7-Day Hassle-Free Guarantee</p>
        </div>
      </div>
      <main className="max-w-4xl mx-auto px-4 py-12 flex-1 w-full space-y-6 text-xs text-gray-700 leading-relaxed">
        <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 space-y-4 shadow-2xs">
          <h2 className="text-base font-extrabold text-gray-900">1. Return Eligibility</h2>
          <p>You can request a return within 7 days of delivery if the product received is damaged, defective, incomplete, or significantly different from description.</p>
          
          <h2 className="text-base font-extrabold text-gray-900 pt-2">2. Refund Processing</h2>
          <p>Approved refunds are disbursed to your original payment method (bKash, Nagad, or Bank Reversal) within 3-5 business days.</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
