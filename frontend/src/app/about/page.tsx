"use client";

import Link from "next/link";
import { Sparkles, ShieldCheck, Heart, Award, Users, Truck } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function AboutUsPage() {
  return (
    <div className="min-h-screen bg-[#f8faf9] flex flex-col text-gray-900">
      <Header />

      {/* Header Banner */}
      <div className="bg-white border-b border-gray-100 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="px-3.5 py-1 rounded-full bg-[#eaf5ef] text-[#2d7a4c] text-xs font-black uppercase tracking-wider">
            Our Story & Heritage
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-gray-900">About Shoukheen</h1>
          <p className="text-xs sm:text-sm text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Empowering Bangladeshi artisans and delivering authentic handcrafted products & next-gen electronic gadgets across the nation.
          </p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full space-y-16">
        {/* Story Section */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-6 space-y-4">
            <h2 className="text-2xl font-black text-gray-900 leading-tight">
              Bridging Traditional Heritage with Modern E-Commerce
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Founded with a passion for authenticity, Shoukheen celebrates the finest Bangladeshi craftsmanship—from terracotta pottery, hand-embroidered Nakshi Kantha silk, to genuine leather heritage bags—alongside cutting-edge electronic gadgets.
            </p>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Every item in our collection undergoes multi-step quality verification before it is carefully packaged and shipped to your doorstep with express courier tracking.
            </p>
          </div>

          <div className="md:col-span-6">
            <img
              src="https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80"
              alt="Artisan Craftsmanship"
              className="w-full h-80 object-cover rounded-3xl border border-gray-100 shadow-md"
            />
          </div>
        </section>

        {/* Core Values */}
        <section className="space-y-6">
          <div className="text-center space-y-1">
            <h2 className="text-2xl font-black text-gray-900">Why Customers Trust Shoukheen</h2>
            <p className="text-xs text-gray-500">Our promise of quality, authenticity, and customer service.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-gray-100 space-y-3 shadow-2xs text-center">
              <div className="w-12 h-12 rounded-2xl bg-[#eaf5ef] text-[#2d7a4c] flex items-center justify-center mx-auto">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-base font-black text-gray-900">100% Authentic Quality</h3>
              <p className="text-xs text-gray-500">Verified products sourced directly from authentic master artisans and certified brand partners.</p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-gray-100 space-y-3 shadow-2xs text-center">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="text-base font-black text-gray-900">Express Delivery</h3>
              <p className="text-xs text-gray-500">Fast nationwide courier shipping across Dhaka, Chittagong, Sylhet, Rajshahi, and all 64 districts.</p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-gray-100 space-y-3 shadow-2xs text-center">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center mx-auto">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="text-base font-black text-gray-900">Customer Satisfaction</h3>
              <p className="text-xs text-gray-500">Dedicated 24/7 support, easy 7-day return policy, and hassle-free refund process.</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
