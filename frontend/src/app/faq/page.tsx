"use client";

import { useState } from "react";
import Link from "next/link";
import { HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function FAQPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: "How long does shipping take across Bangladesh?",
      a: "Inside Dhaka Metro, deliveries are completed within 24 to 48 hours. For areas outside Dhaka (Chittagong, Sylhet, Rajshahi, Khulna, etc.), express courier delivery takes 2 to 3 business days.",
    },
    {
      q: "What payment methods do you accept?",
      a: "We accept Cash on Delivery (COD), bKash Mobile Banking, Nagad Wallet, and online Credit/Debit Card payments via SSLCommerz (Visa, Mastercard, AMEX, City Touch).",
    },
    {
      q: "Are the products authentic and original?",
      a: "Yes! 100% of our products are authentic. Our traditional crafts and Nakshi Kantha textiles are handcrafted by verified master artisans, while electronic gadgets come with official manufacturer replacement warranty.",
    },
    {
      q: "What is your return and refund policy?",
      a: "We offer a 7-day hassle-free return policy. If you receive a damaged, defective, or incorrect product, contact customer support for instant replacement or complete refund.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8faf9] flex flex-col text-gray-900">
      <Header />

      <div className="bg-white border-b border-gray-100 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="px-3.5 py-1 rounded-full bg-[#eaf5ef] text-[#2d7a4c] text-xs font-black uppercase tracking-wider">
            Got Questions?
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-gray-900">Frequently Asked Questions</h1>
        </div>
      </div>

      <main className="max-w-3xl mx-auto px-4 py-12 flex-1 w-full space-y-4">
        {faqs.map((item, idx) => (
          <div key={idx} className="bg-white rounded-3xl border border-gray-100 p-5 space-y-2 shadow-2xs">
            <button
              onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              className="w-full flex items-center justify-between text-left text-sm font-extrabold text-gray-900"
            >
              <span>{item.q}</span>
              {openIdx === idx ? <ChevronUp className="w-4 h-4 text-[#2d7a4c]" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
            </button>
            {openIdx === idx && (
              <p className="text-xs text-gray-600 leading-relaxed pt-2 border-t border-gray-100">
                {item.a}
              </p>
            )}
          </div>
        ))}
      </main>

      <Footer />
    </div>
  );
}
