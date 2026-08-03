"use client";

import { use, Suspense } from "react";
import Link from "next/link";
import { BRANDS, PRODUCTS } from "@/lib/mockData";
import { ProductCard } from "@/components/home/ProductCard";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ArrowLeft } from "lucide-react";

function BrandDetailContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);

  const brand = BRANDS.find((b) => b.slug === slug);
  const brandName = brand ? brand.name : slug;

  const products = PRODUCTS.filter(
    (p) =>
      p.brand?.toLowerCase().replace(/\s+/g, "-") === slug.toLowerCase() ||
      p.brand?.toLowerCase() === brandName.toLowerCase()
  );

  return (
    <div className="min-h-screen bg-[#f8faf9] flex flex-col text-gray-900">
      <Header />

      {/* Header Banner */}
      <div className="bg-white border-b border-gray-100 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 mb-1">
            <Link href="/" className="hover:text-[#2d7a4c]">Home</Link>
            <span>/</span>
            <Link href="/brands" className="hover:text-[#2d7a4c]">Brands</Link>
            <span>/</span>
            <span className="text-gray-900 font-bold capitalize">{brandName}</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#eaf5ef] text-[#2d7a4c] text-[10px] font-extrabold uppercase tracking-wider">
                {brand?.category || "Official Brand"}
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
                {brandName} Products
              </h1>
              <p className="text-xs text-gray-500 mt-1">
                Showing {products.length} products manufactured by {brandName}.
              </p>
            </div>

            <Link
              href="/brands"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2d7a4c] hover:underline"
            >
              <ArrowLeft className="w-4 h-4" /> All Brands Directory
            </Link>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 w-full">
        {products.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5 items-stretch">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} showBuyNow={true} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center space-y-4">
            <h3 className="text-lg font-extrabold text-gray-900">No Products Available</h3>
            <p className="text-xs text-gray-500">
              There are currently no products listed under {brandName}.
            </p>
            <Link
              href="/products"
              className="inline-block px-6 py-2.5 rounded-full bg-[#2d7a4c] text-white font-bold text-xs"
            >
              Browse All Catalog Products
            </Link>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default function BrandDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm font-bold text-[#2d7a4c]">Loading Brand...</div>}>
      <BrandDetailContent params={params} />
    </Suspense>
  );
}
