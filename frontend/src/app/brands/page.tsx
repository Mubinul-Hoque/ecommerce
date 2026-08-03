"use client";

import Link from "next/link";
import { BRANDS, PRODUCTS } from "@/lib/mockData";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ArrowRight, Award } from "lucide-react";

export default function BrandsDirectoryPage() {
  return (
    <div className="min-h-screen bg-[#f8faf9] flex flex-col text-gray-900">
      <Header />

      {/* Header Banner */}
      <div className="bg-white border-b border-gray-100 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 mb-1">
            <Link href="/" className="hover:text-[#2d7a4c]">Home</Link>
            <span>/</span>
            <span className="text-gray-900 font-bold">Featured Brands</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 flex items-center gap-2">
            <Award className="w-7 h-7 text-[#2d7a4c]" /> Top Brand Directory
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Explore authentic local Bangladeshi manufacturers and international partner brands.
          </p>
        </div>
      </div>

      {/* Brands Directory Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 w-full space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BRANDS.map((brand) => {
            const brandProducts = PRODUCTS.filter(
              (p) =>
                p.brand?.toLowerCase().replace(/\s+/g, "-") === brand.slug.toLowerCase() ||
                p.brand?.toLowerCase() === brand.name.toLowerCase()
            );

            return (
              <div
                key={brand.id}
                className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg transition-all flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#eaf5ef] text-[#2d7a4c] text-[10px] font-extrabold uppercase tracking-wider">
                      {brand.category}
                    </span>
                    <span className="text-xs font-bold text-gray-400">
                      {brandProducts.length} Products
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-black text-gray-900 group-hover:text-[#2d7a4c] transition-colors">
                      {brand.name}
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Official verified vendor on Shoukheen marketplace.
                    </p>
                  </div>
                </div>

                <Link
                  href={`/products?brand=${brand.slug}`}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#eaf5ef] hover:bg-[#2d7a4c] text-[#2d7a4c] hover:text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all group/btn"
                >
                  View Brand Products{" "}
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}
