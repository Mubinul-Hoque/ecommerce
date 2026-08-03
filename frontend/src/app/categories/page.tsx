"use client";

import Link from "next/link";
import { CATEGORIES, PRODUCTS } from "@/lib/mockData";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ArrowRight, Layers } from "lucide-react";

export default function CategoriesListingPage() {
  return (
    <div className="min-h-screen bg-[#f8faf9] flex flex-col text-gray-900">
      <Header />

      {/* Header Banner */}
      <div className="bg-white border-b border-gray-100 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 mb-1">
            <Link href="/" className="hover:text-[#2d7a4c]">Home</Link>
            <span>/</span>
            <span className="text-gray-900 font-bold">Categories Directory</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
            Category & Subcategory Directory
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Browse our curated collections of electronic gadgets, handcrafted arts, silk textiles, and leather bags.
          </p>
        </div>
      </div>

      {/* Main Categories Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 w-full space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat) => {
            const categoryProductsCount = PRODUCTS.filter((p) => p.category === cat.slug).length;

            return (
              <div
                key={cat.id}
                className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all group flex flex-col justify-between"
              >
                <div>
                  {/* Category Cover Banner */}
                  <div className="relative h-44 w-full overflow-hidden bg-gray-100">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 via-gray-900/20 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                      <div>
                        <span className="text-[10px] uppercase font-bold tracking-widest text-[#a8e6be]">
                          Collection
                        </span>
                        <h3 className="text-lg font-black leading-snug">{cat.name}</h3>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-sm text-xs font-bold text-white border border-white/30">
                        {categoryProductsCount} Items
                      </span>
                    </div>
                  </div>

                  {/* Subcategories List */}
                  <div className="p-4 space-y-3">
                    <h4 className="text-[11px] font-black uppercase tracking-wider text-gray-400">
                      Subcategories
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {cat.subcategories?.map((sub, idx) => (
                        <Link
                          key={idx}
                          href={`/categories/${cat.slug}?sub=${encodeURIComponent(sub)}`}
                          className="px-3 py-1 rounded-full bg-[#f4f6f5] hover:bg-[#eaf5ef] text-gray-700 hover:text-[#2d7a4c] text-xs font-semibold border border-gray-100 transition-colors"
                        >
                          {sub}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Action Link */}
                <div className="p-4 pt-0">
                  <Link
                    href={`/categories/${cat.slug}`}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#eaf5ef] hover:bg-[#2d7a4c] text-[#2d7a4c] hover:text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all group/btn"
                  >
                    Explore Category Catalog{" "}
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}
