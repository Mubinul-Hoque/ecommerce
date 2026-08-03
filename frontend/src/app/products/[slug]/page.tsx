"use client";

import { useState, useEffect, use, Suspense } from "react";
import Link from "next/link";
import {
  Star,
  ShoppingBag,
  Zap,
  Heart,
  Share2,
  Check,
  Truck,
  ShieldCheck,
  RotateCcw,
  Plus,
  Minus,
  MessageCircle,
  Copy,
  Layers,
  Sparkles,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { PRODUCTS, REVIEWS, Product } from "@/lib/mockData";
import { ProductCard } from "@/components/home/ProductCard";
import { Header } from "@/components/layout/Header";
import { formatPrice } from "@/lib/utils";
import { Footer } from "@/components/layout/Footer";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

function ProductDetailContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const router = useRouter();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  // Find Product or fallback to first product
  const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];

  // Gallery Images State
  const rawImages = product.images && product.images.length > 0
    ? product.images
    : [
        product.image || product.main_image || "",
        "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1572536147248-ac59a8abfa4b?auto=format&fit=crop&w=600&q=80",
      ];

  const galleryImages: string[] = rawImages.map((img) =>
    typeof img === "string" ? img : img.image_url
  );

  const [activeImage, setActiveImage] = useState<string>(galleryImages[0] || "");
  const [zoomStyle, setZoomStyle] = useState({ display: "none", opacity: 0, x: "0%", y: "0%" });
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const [activeTab, setActiveTab] = useState<"desc" | "specs" | "features" | "reviews">("desc");
  const [copiedLink, setCopiedLink] = useState(false);
  const [currentUrl, setCurrentUrl] = useState("");

  useEffect(() => {
    setCurrentUrl(window.location.href);
  }, []);

  // Frequently Bought Together Bundle State
  const bundleItems = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 2);
  const [bundleChecked, setBundleChecked] = useState<{ [id: number]: boolean }>({
    [product.id]: true,
    [bundleItems[0]?.id || 999]: true,
    [bundleItems[1]?.id || 998]: true,
  });

  const toggleBundleItem = (id: number) => {
    setBundleChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const totalBundlePrice =
    (bundleChecked[product.id] ? product.price : 0) +
    bundleItems.reduce(
      (sum, item) => (bundleChecked[item.id] ? sum + item.price : sum),
      0
    );

  // Image Zoom Mouse Handlers
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({ display: "block", opacity: 1, x: `${x}%`, y: `${y}%` });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ display: "none", opacity: 0, x: "0%", y: "0%" });
  };

  const isWishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    router.push(`/checkout?product=${product.slug}&qty=${quantity}`);
  };

  const handleToggleWishlist = () => {
    toggleWishlist(product);
  };

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  // Default specifications and features fallback
  const specifications = product.specifications || {
    "Model Number": product.sku || `SKU-SHK-${product.id}`,
    "Brand Origin": "Bangladesh & Authentic Partners",
    "Material": product.category === "crafts" ? "Terracotta / Pure Silk" : product.category === "bags" ? "Full Grain Leather" : "Aluminium & Silicone",
    "Warranty": "1 Year Official Replacement Warranty",
    "Weight": "450g",
    "Color Options": product.color || "Black, Brown, Gold",
  };

  const features = product.features || [
    "Premium build quality engineered for long-lasting performance.",
    "Authentic Bangladeshi artisan craftsmanship and verified quality checks.",
    "Ergonomic design tailored for style, comfort, and everyday utility.",
    "Backed by 100% money-back guarantee and express nationwide delivery.",
  ];

  // Related Products
  const relatedProducts = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).concat(PRODUCTS.filter((p) => p.id !== product.id)).slice(0, 5);

  return (
    <div className="min-h-screen bg-[#f8faf9] flex flex-col text-gray-900">
      <Header />

      {/* Breadcrumb Navigation */}
      <div className="bg-white border-b border-gray-100 py-3.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-gray-500">
            <Link href="/" className="hover:text-[#2d7a4c]">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-[#2d7a4c]">Products</Link>
            <span>/</span>
            <Link href={`/categories/${product.category}`} className="hover:text-[#2d7a4c] capitalize">
              {product.category}
            </Link>
            <span>/</span>
            <span className="text-gray-900 font-bold line-clamp-1">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Main Product Showcase Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex-1 w-full space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Image Gallery with Interactive Zoom */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex flex-col-reverse sm:flex-row gap-4">
              {/* Thumbnail Selector */}
              <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-y-auto shrink-0">
                {galleryImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(img)}
                    className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 transition-all p-1 bg-white ${
                      activeImage === img
                        ? "border-[#2d7a4c] shadow-md scale-105"
                        : "border-gray-200 hover:border-gray-300 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover rounded-xl" />
                  </button>
                ))}
              </div>

              {/* Main Image with Hover Zoom */}
              <div
                className="relative flex-1 aspect-square rounded-3xl overflow-hidden bg-[#f4f6f5] border border-gray-100 shadow-sm cursor-crosshair group"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                <img
                  src={activeImage}
                  alt={product.name}
                  loading="eager"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover object-center rounded-3xl select-none"
                />

                {/* Magnified Hover Zoom Box */}
                <div
                  className="absolute inset-0 pointer-events-none transition-opacity duration-200 bg-no-repeat rounded-3xl border border-gray-200 shadow-2xl z-20"
                  style={{
                    display: zoomStyle.display,
                    opacity: zoomStyle.opacity,
                    backgroundImage: `url(${activeImage})`,
                    backgroundSize: "220%",
                    backgroundPosition: `${zoomStyle.x} ${zoomStyle.y}`,
                  }}
                />

                {/* Top Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
                  {product.discountPercentage && (
                    <span className="px-3 py-1 rounded-full bg-[#2d7a4c] text-white font-extrabold text-xs tracking-wider shadow-md">
                      -{product.discountPercentage}% OFF
                    </span>
                  )}
                  {product.isNew && (
                    <span className="px-3 py-1 rounded-full bg-amber-500 text-white font-extrabold text-xs tracking-wider shadow-md">
                      NEW RELEASE
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Product Info & Buy Options */}
          <div className="lg:col-span-6 space-y-6">
            {/* Title & Category Info */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-[#eaf5ef] text-[#2d7a4c] text-xs font-bold uppercase tracking-wider">
                  {product.category}
                </span>
                <span className="text-xs font-mono text-gray-400 font-semibold">
                  SKU: <strong className="text-gray-700">{product.sku || `SKU-SHK-${product.id}`}</strong>
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-snug">
                {product.name}
              </h1>

              {/* Brand & Ratings */}
              <div className="flex flex-wrap items-center gap-4 text-xs pt-1">
                {product.brand && (
                  <span className="text-gray-500">
                    Brand: <Link href={`/brands/${product.brand.toLowerCase().replace(/\s+/g, "-")}`} className="font-bold text-[#2d7a4c] hover:underline">{product.brand}</Link>
                  </span>
                )}

                <div className="flex items-center gap-1.5 border-l border-gray-200 pl-4">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating || 5)
                            ? "text-amber-400 fill-amber-400"
                            : "text-gray-200 fill-gray-200"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-extrabold text-gray-900">{product.rating || 4.9}</span>
                  <a href="#reviews" onClick={() => setActiveTab("reviews")} className="text-gray-500 underline hover:text-[#2d7a4c] ml-1">
                    ({product.reviewCount || product.review_count || 0} customer reviews)
                  </a>
                </div>
              </div>
            </div>

            {/* Pricing Card */}
            <div className="p-4 rounded-2xl bg-white border border-gray-100 space-y-1 shadow-2xs">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-black text-gray-900">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-base text-gray-400 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                {product.discountPercentage && (
                  <span className="text-xs font-bold text-[#2d7a4c] bg-[#eaf5ef] px-2.5 py-0.5 rounded-full">
                    Save {formatPrice(product.originalPrice! - product.price)}
                  </span>
                )}
              </div>
              <p className="text-[11px] text-gray-500 font-medium">Inclusive of all local taxes & warranty options.</p>
            </div>

            {/* Short Description */}
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              {product.shortDesc}
            </p>

            {/* Stock Availability Indicator */}
            <div className="space-y-1.5 pt-2">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="flex items-center gap-1.5 text-[#2d7a4c]">
                  <span className="w-2 h-2 rounded-full bg-[#2d7a4c] animate-pulse" />
                  In Stock & Ready to Ship
                </span>
                <span className="text-gray-500">
                  {product.stockSold || 28} / {product.totalStock || 35} Units Remaining
                </span>
              </div>
            </div>

            {/* Color & Size Selector */}
            <div className="space-y-4 pt-2">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-gray-900 block mb-2">
                  Color: <span className="text-[#2d7a4c] font-bold">{product.color || "Black"}</span>
                </span>
                <div className="flex gap-2">
                  {["Black", "Brown", "Gold"].map((c) => (
                    <button
                      key={c}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                        (product.color || "Black") === c
                          ? "bg-[#2d7a4c] text-white border-[#2d7a4c]"
                          : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-gray-900 block mb-2">
                  Size Options:
                </span>
                <div className="flex gap-2">
                  {["Standard", "S", "M", "L", "XL"].map((s) => (
                    <button
                      key={s}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                        (product.size || "Standard") === s
                          ? "bg-[#2d7a4c] text-white border-[#2d7a4c]"
                          : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Quantity Selector & Action Buttons */}
            {/* Quantity Selector, Add to Cart, Buy Now, & Wishlist Side by Side */}
            <div className="pt-4 space-y-3">
              {/* Quantity Selector */}
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-gray-500">Quantity:</span>
                <div className="flex items-center rounded-2xl border border-gray-200 bg-white p-1 shadow-2xs">
                  <button
                    onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                    className="p-1.5 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center font-extrabold text-sm text-gray-900">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((prev) => prev + 1)}
                    className="p-1.5 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Add to Cart + Buy Now + Wishlist Side by Side */}
              <div className="flex items-center gap-2 sm:gap-3">
                {/* Add to Cart */}
                <button
                  onClick={handleAddToCart}
                  className={`flex-1 py-3.5 px-3 sm:px-5 rounded-2xl font-extrabold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all shadow-md ${
                    isAdded
                      ? "bg-[#2d7a4c] text-white"
                      : "bg-[#eaf5ef] text-[#2d7a4c] hover:bg-[#2d7a4c] hover:text-white"
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-4 h-4" /> Added
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" /> Add to Cart
                    </>
                  )}
                </button>

                {/* Vibrant Buy Now Button */}
                <button
                  onClick={handleBuyNow}
                  className="flex-1 py-3.5 px-3 sm:px-5 rounded-2xl font-extrabold text-xs sm:text-sm bg-[#2d7a4c] hover:bg-[#23633d] text-white flex items-center justify-center gap-1.5 transition-all shadow-lg shadow-[#2d7a4c]/25 whitespace-nowrap"
                >
                  <Zap className="w-4 h-4 fill-amber-300 text-amber-300 shrink-0" /> Buy Now
                </button>

                {/* Wishlist Button */}
                <button
                  onClick={handleToggleWishlist}
                  className={`p-3.5 rounded-2xl border transition-all shrink-0 ${
                    isWishlisted
                      ? "bg-rose-50 border-rose-200 text-rose-500 shadow-sm"
                      : "bg-white border-gray-200 text-gray-500 hover:text-rose-500 hover:border-gray-300"
                  }`}
                  aria-label="Wishlist Product"
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? "fill-rose-500" : ""}`} />
                </button>
              </div>
            </div>

            {/* Social Share Buttons */}
            <div className="pt-4 border-t border-gray-200 flex items-center justify-between">
              <span className="text-xs font-bold text-gray-500 flex items-center gap-1.5">
                <Share2 className="w-4 h-4 text-[#2d7a4c]" /> Share Product:
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyLink}
                  className="p-2 rounded-xl bg-white border border-gray-200 text-gray-600 hover:text-[#2d7a4c] hover:border-[#2d7a4c] transition-all text-xs font-bold flex items-center gap-1"
                >
                  <Copy className="w-3.5 h-3.5" /> {copiedLink ? "Copied!" : "Copy Link"}
                </button>
                <a
                  href={`https://facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-xl bg-white border border-gray-200 text-gray-600 hover:text-blue-600 hover:border-blue-300 transition-all"
                  aria-label="Share on Facebook"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-xl bg-white border border-gray-200 text-gray-600 hover:text-sky-500 hover:border-sky-300 transition-all"
                  aria-label="Share on Twitter"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.936 9.936 0 0024 4.59z"/>
                  </svg>
                </a>
                <a
                  href={`https://api.whatsapp.com/send?text=${encodeURIComponent(currentUrl)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-xl bg-white border border-gray-200 text-gray-600 hover:text-emerald-600 hover:border-emerald-300 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Frequently Bought Together Bundle Section */}
        <section className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#2d7a4c]" />
            <h2 className="text-xl font-extrabold text-gray-900">Frequently Bought Together</h2>
          </div>

          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex flex-wrap items-center gap-4">
              {/* Main Item */}
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={bundleChecked[product.id]}
                  onChange={() => toggleBundleItem(product.id)}
                  className="accent-[#2d7a4c] rounded w-4 h-4"
                />
                <img src={product.image} alt={product.name} className="w-16 h-16 rounded-xl object-cover border border-gray-100" />
              </div>

              {bundleItems.map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                  <span className="text-lg font-black text-gray-300">+</span>
                  <input
                    type="checkbox"
                    checked={bundleChecked[item.id]}
                    onChange={() => toggleBundleItem(item.id)}
                    className="accent-[#2d7a4c] rounded w-4 h-4"
                  />
                  <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover border border-gray-100" />
                </div>
              ))}
            </div>

            {/* Bundle Price & Add CTA */}
            <div className="flex flex-col sm:flex-row items-center gap-4 border-t lg:border-t-0 lg:border-l border-gray-200 pt-4 lg:pt-0 lg:pl-8 text-center sm:text-left">
              <div>
                <span className="text-xs font-bold text-gray-400 block">Total Bundle Price:</span>
                <span className="text-2xl font-black text-gray-900">{formatPrice(totalBundlePrice)}</span>
              </div>
              <button
                onClick={handleAddToCart}
                className="px-6 py-3 rounded-2xl bg-[#2d7a4c] hover:bg-[#23633d] text-white font-extrabold text-xs shadow-md transition-all whitespace-nowrap"
              >
                Add Bundle to Cart
              </button>
            </div>
          </div>
        </section>

        {/* Detailed Tabs Section (Description, Specifications, Features, Reviews) */}
        <section id="reviews" className="bg-[#f8faf9] rounded-3xl border border-gray-100 overflow-hidden shadow-xs">
          {/* Tab Navigation Bar */}
          <div className="flex border-b border-gray-100 overflow-x-auto bg-[#f8faf9]">
            {[
              { id: "desc", label: "Product Description" },
              { id: "specs", label: "Specifications" },
              { id: "features", label: "Key Features" },
              { id: "reviews", label: `Customer Reviews (${product.reviewCount || product.review_count || 0})` },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-6 py-4 text-xs sm:text-sm font-extrabold transition-all border-b-2 whitespace-nowrap ${
                  activeTab === tab.id
                    ? "border-[#2d7a4c] text-[#2d7a4c] bg-white"
                    : "border-transparent text-gray-500 hover:text-gray-900"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content Panels */}
          <div className="p-6 sm:p-8">
            {activeTab === "desc" && (
              <div className="space-y-4 text-xs sm:text-sm text-gray-600 leading-relaxed max-w-4xl">
                <p>
                  {product.fullDesc ||
                    `${product.name} combines authentic craftsmanship with modern quality standards. Designed and engineered for maximum durability and aesthetic elegance, this item stands out as a flagship selection in our ${product.category} collection.`}
                </p>
                <p>
                  Each piece undergoes rigorous multi-tier quality control checks prior to packaging. Whether you are buying for personal everyday use or gifting to loved ones, this product offers an unmatched blend of value, aesthetic charm, and premium warranty backing.
                </p>
              </div>
            )}

            {activeTab === "specs" && (
              <div className="max-w-2xl">
                <div className="divide-y divide-gray-100 border border-gray-100 rounded-2xl overflow-hidden">
                  {Object.entries(specifications).map(([key, val], idx) => (
                    <div key={idx} className="flex py-3 px-4 text-xs">
                      <span className="w-1/3 font-bold text-gray-500">{key}</span>
                      <span className="w-2/3 font-bold text-gray-900">{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "features" && (
              <div className="space-y-3 max-w-2xl">
                {features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-gray-700 font-semibold">
                    <div className="p-1 rounded-full bg-[#eaf5ef] text-[#2d7a4c] mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="space-y-8">
                {/* Rating Overview Bar */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-[#f8faf9] p-6 rounded-2xl border border-gray-100">
                  <div className="md:col-span-4 text-center md:text-left space-y-1">
                    <div className="text-4xl font-black text-gray-900">{product.rating}</div>
                    <div className="flex items-center justify-center md:justify-start gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-xs text-gray-500 font-medium">Based on {product.reviewCount} verified ratings</p>
                  </div>

                  {/* Rating Breakdown Bars */}
                  <div className="md:col-span-8 space-y-1.5">
                    {[5, 4, 3, 2, 1].map((star) => (
                      <div key={star} className="flex items-center gap-3 text-xs">
                        <span className="w-8 font-bold text-gray-600">{star} ★</span>
                        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#2d7a4c] rounded-full"
                            style={{ width: `${star === 5 ? 85 : star === 4 ? 12 : 3}%` }}
                          />
                        </div>
                        <span className="w-8 text-right text-gray-400 font-bold">
                          {star === 5 ? "85%" : star === 4 ? "12%" : "3%"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Reviews List */}
                <div className="space-y-4">
                  {REVIEWS.map((rev) => (
                    <div key={rev.id} className="p-5 rounded-2xl bg-white border border-gray-100 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <img src={rev.avatar} alt={rev.author} className="w-10 h-10 rounded-full object-cover" />
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="text-xs font-extrabold text-gray-900">{rev.author}</h4>
                              {rev.verified && (
                                <span className="bg-[#eaf5ef] text-[#2d7a4c] text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                                  <Check className="w-3 h-3" /> Verified Buyer
                                </span>
                              )}
                            </div>
                            <span className="text-[10px] text-gray-400">{rev.location} • {rev.date}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-gray-600 leading-relaxed pt-1">{rev.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Related Products Grid */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-gray-900">Related Products You Might Like</h2>
            <Link href="/products" className="text-xs font-bold text-[#2d7a4c] hover:underline">
              View Full Catalog →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} showBuyNow={true} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm font-bold text-[#2d7a4c]">Loading Product Details...</div>}>
      <ProductDetailContent params={params} />
    </Suspense>
  );
}
