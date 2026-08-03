import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#f8faf9] flex flex-col text-gray-900">
      <Header />
      <div className="bg-white border-b border-gray-100 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-2">
          <h1 className="text-3xl font-black text-gray-900">Privacy Policy</h1>
          <p className="text-xs text-gray-500">Effective Date: January 01, 2026</p>
        </div>
      </div>
      <main className="max-w-4xl mx-auto px-4 py-12 flex-1 w-full space-y-6 text-xs text-gray-700 leading-relaxed">
        <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 space-y-4 shadow-2xs">
          <h2 className="text-base font-extrabold text-gray-900">1. Information We Collect</h2>
          <p>At Shoukheen, we collect personal information such as your name, email address, phone number, shipping address, and payment transaction details when you place an order or create an account.</p>
          
          <h2 className="text-base font-extrabold text-gray-900 pt-2">2. How We Use Your Data</h2>
          <p>We use your information exclusively to process orders, deliver packages via courier partners, send order status SMS/email updates, and improve your shopping experience.</p>
          
          <h2 className="text-base font-extrabold text-gray-900 pt-2">3. Payment & Data Security</h2>
          <p>We do not store your credit card details or mobile banking PINs. All transactions are securely encrypted via SSLCommerz, bKash, and Nagad official merchant APIs using 256-bit SSL encryption.</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
