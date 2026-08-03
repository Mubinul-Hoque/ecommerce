"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/lib/mockData";
import { ProductCard } from "./ProductCard";

export function BestSellers() {
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller);

  return (
    <section className="py-6 sm:py-8 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">Best Sellers</h2>
            <p className="text-xs text-gray-500 mt-0.5">Our most popular and highest rated items.</p>
          </div>
          <Link
            href="/products?sort=best-selling"
            className="inline-flex items-center gap-1 text-sm font-bold text-[#2d7a4c] hover:underline group"
          >
            View All <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5 items-stretch">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} showBuyNow={true} />
          ))}
        </div>
      </div>
    </section>
  );
}

