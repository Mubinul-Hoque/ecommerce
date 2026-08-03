"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Filter,
  SlidersHorizontal,
  X,
  RotateCcw,
  Check,
  Star,
  ChevronDown,
  Search as SearchIcon,
} from "lucide-react";
import { PRODUCTS, CATEGORIES, BRANDS, Product } from "@/lib/mockData";
import { ProductCard } from "@/components/home/ProductCard";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { paginateArray } from "@/lib/performance";

const AVAILABLE_COLORS = ["Black", "White", "Brown", "Green", "Gold", "Silver"];
const AVAILABLE_SIZES = ["Standard", "S", "M", "L", "XL"];

function ProductsCatalogContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const initialBrand = searchParams.get("brand") || "all";
  const initialSearch = searchParams.get("search") || "";

  const initialSort = searchParams.get("sort") || "newest";

  // Filter States
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>("all");
  const [selectedBrand, setSelectedBrand] = useState<string>(initialBrand);
  const [selectedColor, setSelectedColor] = useState<string>("all");
  const [selectedSize, setSelectedSize] = useState<string>("all");
  const [minPrice, setMinPrice] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(50000);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [minRating, setMinRating] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);
  const [sortBy, setSortBy] = useState<string>(initialSort);

  // Pagination State
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(8);

  // Mobile Filter Drawer State
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);

  // Available Subcategories based on selected category
  const activeCategoryObj = CATEGORIES.find((c) => c.slug === selectedCategory);
  const availableSubcategories = activeCategoryObj?.subcategories || [];

  // Clear All Filters
  const handleResetFilters = () => {
    setSelectedCategory("all");
    setSelectedSubcategory("all");
    setSelectedBrand("all");
    setSelectedColor("all");
    setSelectedSize("all");
    setMinPrice(0);
    setMaxPrice(50000);
    setInStockOnly(false);
    setMinRating(0);
    setSearchQuery("");
    setSortBy("newest");
  };

  // Filter Logic
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const prodCat = product.category || product.category_name || "";
      const prodBrand = product.brand || product.brand_name || "";

      // Search Query Filter
      if (
        searchQuery &&
        !product.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !prodCat.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !prodBrand.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false;
      }

      // Category Filter
      if (selectedCategory !== "all" && prodCat !== selectedCategory) {
        return false;
      }

      // Subcategory Filter
      if (selectedSubcategory !== "all" && product.subcategory !== selectedSubcategory) {
        return false;
      }

      // Brand Filter
      if (
        selectedBrand !== "all" &&
        product.brand?.toLowerCase().replace(/\s+/g, "-") !== selectedBrand.toLowerCase().replace(/\s+/g, "-") &&
        product.brand !== selectedBrand
      ) {
        return false;
      }

      // Color Filter
      if (selectedColor !== "all" && product.color !== selectedColor) {
        return false;
      }

      // Size Filter
      if (selectedSize !== "all" && product.size !== selectedSize) {
        return false;
      }

      // Price Filter (in cents, divide by 100 or compare in raw price)
      const rawPrice = product.price / 100;
      if (rawPrice < minPrice || rawPrice > maxPrice) {
        return false;
      }

      // Stock Availability Filter
      if (inStockOnly && !product.inStock) {
        return false;
      }

      // Rating Filter
      if (minRating > 0 && (product.rating || 5) < minRating) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === "newest") return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      if (sortBy === "best-selling") return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0) || ((b.reviewCount || b.review_count || 0) - (a.reviewCount || a.review_count || 0));
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      if (sortBy === "rating") return (b.rating || 5) - (a.rating || 5);
      return 0;
    });
  }, [
    searchQuery,
    selectedCategory,
    selectedSubcategory,
    selectedBrand,
    selectedColor,
    selectedSize,
    minPrice,
    maxPrice,
    inStockOnly,
    minRating,
    sortBy,
  ]);

  return (
    <div className="min-h-screen bg-[#f8faf9] flex flex-col text-gray-900">
      <Header />

      {/* Breadcrumb & Header Banner */}
      <div className="bg-white border-b border-gray-100 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 mb-1">
                <Link href="/" className="hover:text-[#2d7a4c]">Home</Link>
                <span>/</span>
                <span className="text-gray-900 font-bold">Product Catalog</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                Explore Product Catalog
              </h1>
              <p className="text-xs text-gray-500 mt-1">
                Discover artisan crafts, tech wearables, leather bags & custom Bengal creations.
              </p>
            </div>

            {/* Catalog Search Bar */}
            <div className="relative w-full md:w-72">
              <input
                type="text"
                placeholder="Filter catalog..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-800 text-xs rounded-full pl-4 pr-9 py-2.5 focus:outline-none focus:border-[#2d7a4c] focus:bg-white transition-all"
              />
              <SearchIcon className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Catalog Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Sidebar Filters (Desktop & Mobile Drawer) */}
          <aside
            className={`fixed inset-y-0 left-0 z-50 w-80 bg-white p-6 shadow-2xl transition-transform duration-300 lg:static lg:z-auto lg:w-64 lg:bg-transparent lg:p-0 lg:shadow-none ${
              mobileFilterOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
            }`}
          >
            <div className="space-y-6 overflow-y-auto max-h-full lg:max-h-none pr-1">
              {/* Sidebar Header */}
              <div className="flex items-center justify-between border-b border-gray-200 pb-4">
                <div className="flex items-center gap-2 text-sm font-extrabold text-gray-900">
                  <SlidersHorizontal className="w-4 h-4 text-[#2d7a4c]" /> Product Filters
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleResetFilters}
                    className="text-xs font-bold text-[#2d7a4c] hover:underline flex items-center gap-1"
                  >
                    <RotateCcw className="w-3 h-3" /> Reset
                  </button>
                  <button
                    onClick={() => setMobileFilterOpen(false)}
                    className="lg:hidden p-1 rounded-full text-gray-500 hover:bg-gray-100"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* 1. Category Filter */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-black uppercase tracking-wider text-gray-900">Categories</h3>
                <div className="space-y-1.5">
                  <button
                    onClick={() => {
                      setSelectedCategory("all");
                      setSelectedSubcategory("all");
                    }}
                    className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center justify-between ${
                      selectedCategory === "all"
                        ? "bg-[#2d7a4c] text-white"
                        : "text-gray-700 hover:bg-[#eaf5ef] hover:text-[#2d7a4c]"
                    }`}
                  >
                    <span>All Categories</span>
                    <span className="text-[10px] font-semibold opacity-80">{PRODUCTS.length}</span>
                  </button>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setSelectedCategory(cat.slug);
                        setSelectedSubcategory("all");
                      }}
                      className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center justify-between ${
                        selectedCategory === cat.slug
                          ? "bg-[#2d7a4c] text-white font-bold"
                          : "text-gray-700 hover:bg-[#eaf5ef] hover:text-[#2d7a4c]"
                      }`}
                    >
                      <span>{cat.name}</span>
                      <span className="text-[10px] font-medium opacity-80">
                        {PRODUCTS.filter((p) => p.category === cat.slug).length}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Subcategory Filter (If category selected) */}
              {availableSubcategories.length > 0 && (
                <div className="space-y-2.5 pt-4 border-t border-gray-200">
                  <h3 className="text-xs font-black uppercase tracking-wider text-gray-900">Subcategories</h3>
                  <div className="space-y-1.5">
                    <button
                      onClick={() => setSelectedSubcategory("all")}
                      className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                        selectedSubcategory === "all"
                          ? "bg-[#eaf5ef] text-[#2d7a4c] font-bold"
                          : "text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      All Subcategories
                    </button>
                    {availableSubcategories.map((sub, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedSubcategory(sub)}
                        className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                          selectedSubcategory === sub
                            ? "bg-[#2d7a4c] text-white font-bold"
                            : "text-gray-600 hover:bg-[#eaf5ef] hover:text-[#2d7a4c]"
                        }`}
                      >
                        {sub}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* 3. Brand Filter */}
              <div className="space-y-2.5 pt-4 border-t border-gray-200">
                <h3 className="text-xs font-black uppercase tracking-wider text-gray-900">Brands</h3>
                <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                  <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer hover:text-[#2d7a4c]">
                    <input
                      type="radio"
                      name="brand"
                      checked={selectedBrand === "all"}
                      onChange={() => setSelectedBrand("all")}
                      className="accent-[#2d7a4c]"
                    />
                    <span className="font-semibold">All Brands</span>
                  </label>
                  {BRANDS.map((brand) => (
                    <label
                      key={brand.id}
                      className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer hover:text-[#2d7a4c]"
                    >
                      <input
                        type="radio"
                        name="brand"
                        checked={selectedBrand === brand.slug || selectedBrand === brand.name}
                        onChange={() => setSelectedBrand(brand.slug)}
                        className="accent-[#2d7a4c]"
                      />
                      <span>{brand.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* 4. Price Filter */}
              <div className="space-y-3 pt-4 border-t border-gray-200">
                <h3 className="text-xs font-black uppercase tracking-wider text-gray-900">Price Range</h3>
                <div className="flex items-center gap-2">
                  <div className="flex-1">
                    <span className="text-[10px] text-gray-400 font-semibold">Min ($)</span>
                    <input
                      type="number"
                      value={minPrice}
                      onChange={(e) => setMinPrice(Number(e.target.value))}
                      className="w-full bg-[#f4f6f5] border border-gray-200 text-xs rounded-xl px-2.5 py-1.5 text-gray-800"
                    />
                  </div>
                  <span className="text-gray-400 font-bold mt-4">-</span>
                  <div className="flex-1">
                    <span className="text-[10px] text-gray-400 font-semibold">Max ($)</span>
                    <input
                      type="number"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(Number(e.target.value))}
                      className="w-full bg-[#f4f6f5] border border-gray-200 text-xs rounded-xl px-2.5 py-1.5 text-gray-800"
                    />
                  </div>
                </div>
              </div>

              {/* 5. Color Filter */}
              <div className="space-y-2.5 pt-4 border-t border-gray-200">
                <h3 className="text-xs font-black uppercase tracking-wider text-gray-900">Color</h3>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => setSelectedColor("all")}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition-all ${
                      selectedColor === "all"
                        ? "bg-[#2d7a4c] text-white border-[#2d7a4c]"
                        : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    All
                  </button>
                  {AVAILABLE_COLORS.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-all ${
                        selectedColor === color
                          ? "bg-[#2d7a4c] text-white border-[#2d7a4c] font-bold"
                          : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* 6. Size Filter */}
              <div className="space-y-2.5 pt-4 border-t border-gray-200">
                <h3 className="text-xs font-black uppercase tracking-wider text-gray-900">Size</h3>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => setSelectedSize("all")}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition-all ${
                      selectedSize === "all"
                        ? "bg-[#2d7a4c] text-white border-[#2d7a4c]"
                        : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    All
                  </button>
                  {AVAILABLE_SIZES.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-all ${
                        selectedSize === size
                          ? "bg-[#2d7a4c] text-white border-[#2d7a4c] font-bold"
                          : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* 7. Availability & Rating Filter */}
              <div className="space-y-3 pt-4 border-t border-gray-200">
                <h3 className="text-xs font-black uppercase tracking-wider text-gray-900">Availability & Rating</h3>
                <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="accent-[#2d7a4c] rounded"
                  />
                  <span className="font-semibold">In Stock Only</span>
                </label>

                <div className="space-y-1.5 pt-2">
                  <span className="text-[11px] font-semibold text-gray-500 block">Minimum Rating</span>
                  <div className="flex items-center gap-2">
                    {[0, 4.5, 4.8].map((rating) => (
                      <button
                        key={rating}
                        onClick={() => setMinRating(rating)}
                        className={`px-2.5 py-1 rounded-xl text-xs font-bold border flex items-center gap-1 transition-all ${
                          minRating === rating
                            ? "bg-[#2d7a4c] text-white border-[#2d7a4c]"
                            : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        {rating === 0 ? "All" : `${rating}★ +`}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Right Product Grid Area */}
          <div className="flex-1 w-full space-y-6">
            {/* Toolbar Top Bar */}
            <div className="bg-white p-4 rounded-2xl border border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xs">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setMobileFilterOpen(true)}
                  className="lg:hidden px-3.5 py-2 rounded-xl border border-gray-200 text-xs font-bold text-gray-700 flex items-center gap-2 hover:bg-gray-50"
                >
                  <Filter className="w-4 h-4 text-[#2d7a4c]" /> Filters
                </button>
                <span className="text-xs font-bold text-gray-700">
                  Showing <span className="text-[#2d7a4c]">{filteredProducts.length}</span> Products
                </span>
              </div>

              {/* Sort By Selector */}
              <div className="flex items-center gap-2 text-xs font-semibold text-gray-600">
                <span>Sort By:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-[#f4f6f5] border border-gray-200 text-gray-900 text-xs font-bold rounded-xl px-3 py-2 focus:outline-none focus:border-[#2d7a4c] cursor-pointer"
                >
                  <option value="newest">Newest</option>
                  <option value="best-selling">Best Selling</option>
                  <option value="price-low">Price Low → High</option>
                  <option value="price-high">Price High → Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>

            {/* Paginated Products Grid */}
            {(() => {
              const pagination = paginateArray(filteredProducts, currentPage, pageSize);
              return pagination.items.length > 0 ? (
                <div className="space-y-8">
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 items-stretch">
                    {pagination.items.map((product) => (
                      <ProductCard key={product.id} product={product} showBuyNow={true} />
                    ))}
                  </div>

                  {/* Interactive Pagination Bar */}
                  {pagination.totalPages > 1 && (
                    <div className="bg-white p-4 rounded-2xl border border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xs">
                      <div className="text-xs text-gray-500 font-bold">
                        Showing page <strong className="text-gray-900">{pagination.currentPage}</strong> of{" "}
                        <strong className="text-gray-900">{pagination.totalPages}</strong> ({pagination.totalItems} Total Products)
                      </div>

                      <div className="flex items-center gap-2">
                        {/* Previous Button */}
                        <button
                          disabled={!pagination.hasPrevPage}
                          onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                          className="px-3.5 py-1.5 rounded-xl border border-gray-200 text-xs font-extrabold text-gray-700 hover:bg-[#eaf5ef] hover:text-[#2d7a4c] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                        >
                          ← Prev
                        </button>

                        {/* Page Numbers */}
                        {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((pageNum) => (
                          <button
                            key={pageNum}
                            onClick={() => setCurrentPage(pageNum)}
                            className={`w-8 h-8 rounded-xl text-xs font-black transition-all ${
                              currentPage === pageNum
                                ? "bg-[#2d7a4c] text-white shadow-xs"
                                : "bg-[#f4f6f5] text-gray-700 hover:bg-gray-200"
                            }`}
                          >
                            {pageNum}
                          </button>
                        ))}

                        {/* Next Button */}
                        <button
                          disabled={!pagination.hasNextPage}
                          onClick={() => setCurrentPage((prev) => Math.min(pagination.totalPages, prev + 1))}
                          className="px-3.5 py-1.5 rounded-xl border border-gray-200 text-xs font-extrabold text-gray-700 hover:bg-[#eaf5ef] hover:text-[#2d7a4c] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                        >
                          Next →
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#eaf5ef] text-[#2d7a4c] flex items-center justify-center mx-auto text-2xl font-black">
                    ?
                  </div>
                  <h3 className="text-lg font-extrabold text-gray-900">No Products Matched</h3>
                  <p className="text-xs text-gray-500 max-w-sm mx-auto">
                    Try adjusting your filter parameters, price limits, or clearing search keywords.
                  </p>
                  <button
                    onClick={handleResetFilters}
                    className="px-6 py-2.5 rounded-full bg-[#2d7a4c] text-white font-bold text-xs hover:bg-[#23633d] transition-all shadow-md"
                  >
                    Clear All Filters
                  </button>
                </div>
              );
            })()}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm font-bold text-[#2d7a4c]">Loading Catalog...</div>}>
      <ProductsCatalogContent />
    </Suspense>
  );
}
