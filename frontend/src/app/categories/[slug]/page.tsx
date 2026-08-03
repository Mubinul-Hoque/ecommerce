"use client";

import { use, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CATEGORIES, PRODUCTS } from "@/lib/mockData";
import { ProductCard } from "@/components/home/ProductCard";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ArrowLeft } from "lucide-react";

function CategoryDetailContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const searchParams = useSearchParams();
  const selectedSub = searchParams.get("sub") || "all";

  const category = CATEGORIES.find((c) => c.slug === slug);
  const categoryName = category ? category.name : slug;

  let products = PRODUCTS.filter((p) => p.category === slug);
  if (selectedSub !== "all") {
    products = products.filter((p) => p.subcategory === selectedSub);
  }

  return (
    <div className="min-h-screen bg-[#f8faf9] flex flex-col text-gray-900">
      <Header />

      {/* Header Banner */}
      <div className="bg-white border-b border-gray-100 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-gray-500">
            <Link href="/" className="hover:text-[#2d7a4c]">Home</Link>
            <span>/</span>
            <Link href="/categories" className="hover:text-[#2d7a4c]">Categories</Link>
            <span>/</span>
            <span className="text-gray-900 font-bold capitalize">{categoryName}</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                {categoryName}
              </h1>
              <p className="text-xs text-gray-500 mt-1">
                Showing {products.length} curated products in {categoryName}.
              </p>
            </div>

            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2d7a4c] hover:underline"
            >
              <ArrowLeft className="w-4 h-4" /> View All Catalog Products
            </Link>
          </div>

          {/* Subcategories Filter Bar */}
          {category?.subcategories && category.subcategories.length > 0 && (
            <div className="pt-2 flex items-center gap-2 overflow-x-auto pb-1">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider shrink-0">
                Subcategory:
              </span>
              <Link
                href={`/categories/${slug}`}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all shrink-0 ${
                  selectedSub === "all"
                    ? "bg-[#2d7a4c] text-white"
                    : "bg-[#f4f6f5] text-gray-700 hover:bg-[#eaf5ef] hover:text-[#2d7a4c]"
                }`}
              >
                All ({PRODUCTS.filter((p) => p.category === slug).length})
              </Link>
              {category.subcategories.map((sub, idx) => {
                const subCount = PRODUCTS.filter(
                  (p) => p.category === slug && p.subcategory === sub
                ).length;
                return (
                  <Link
                    key={idx}
                    href={`/categories/${slug}?sub=${encodeURIComponent(sub)}`}
                    className={`px-3 py-1 rounded-full text-xs font-bold transition-all shrink-0 ${
                      selectedSub === sub
                        ? "bg-[#2d7a4c] text-white"
                        : "bg-[#f4f6f5] text-gray-700 hover:bg-[#eaf5ef] hover:text-[#2d7a4c]"
                    }`}
                  >
                    {sub} ({subCount})
                  </Link>
                );
              })}
            </div>
          )}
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
            <h3 className="text-lg font-extrabold text-gray-900">No Products Found</h3>
            <p className="text-xs text-gray-500">
              There are currently no products available under this subcategory.
            </p>
            <Link
              href={`/categories/${slug}`}
              className="inline-block px-6 py-2.5 rounded-full bg-[#2d7a4c] text-white font-bold text-xs"
            >
              View All {categoryName} Products
            </Link>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default function CategoryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm font-bold text-[#2d7a4c]">Loading Category...</div>}>
      <CategoryDetailContent params={params} />
    </Suspense>
  );
}
