import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function TermsConditionsPage() {
  return (
    <div className="min-h-screen bg-[#f8faf9] flex flex-col text-gray-900">
      <Header />
      <div className="bg-white border-b border-gray-100 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-2">
          <h1 className="text-3xl font-black text-gray-900">Terms & Conditions</h1>
          <p className="text-xs text-gray-500">Last Updated: January 01, 2026</p>
        </div>
      </div>
      <main className="max-w-4xl mx-auto px-4 py-12 flex-1 w-full space-y-6 text-xs text-gray-700 leading-relaxed">
        <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 space-y-4 shadow-2xs">
          <h2 className="text-base font-extrabold text-gray-900">1. Acceptance of Terms</h2>
          <p>By accessing or placing an order on Shoukheen, you agree to be bound by these Terms & Conditions and all applicable laws in Bangladesh.</p>
          
          <h2 className="text-base font-extrabold text-gray-900 pt-2">2. Product Pricing & Availability</h2>
          <p>Prices and stock availability are subject to change without prior notice. In the event of a pricing error, Shoukheen reserves the right to cancel affected unfulfilled orders.</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
