"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/lib/mockData";
import { ProductCard } from "./ProductCard";

export function FeaturedProducts() {
  const [activeTab, setActiveTab] = useState("all");

  const tabs = [
    { id: "all", label: "All Curations" },
    { id: "electronics", label: "Electronics" },
    { id: "crafts", label: "Arts & Crafts" },
    { id: "jewelry", label: "Jewelry" },
    { id: "bags", label: "Bags" },
  ];

  const filteredProducts =
    activeTab === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeTab);

  return (
    <section className="py-6 sm:py-8 bg-[#f8faf9] border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Header matching Reference Design */}
        <div className="flex items-center justify-between">
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">Featured Products</h2>
          <Link
            href="/products"
            className="inline-flex items-center gap-1 text-sm font-bold text-[#2d7a4c] hover:underline group"
          >
            View All <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Product Cards Grid matching Reference Design (5 Columns on Desktop) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
          {filteredProducts.slice(0, 5).map((product) => (
            <ProductCard key={product.id} product={product} showBuyNow={true} />
          ))}
        </div>
      </div>
    </section>
  );
}

