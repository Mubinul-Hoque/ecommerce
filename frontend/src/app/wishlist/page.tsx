"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, ShoppingBag, Trash2, ArrowLeft, ArrowRight, Check } from "lucide-react";
import { PRODUCTS, Product } from "@/lib/mockData";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";

export default function WishlistPage() {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const [addedItems, setAddedItems] = useState<{ [id: number]: boolean }>({});

  const handleRemoveFromWishlist = (id: number) => {
    removeFromWishlist(id);
  };

  const handleAddToCart = (product: Product) => {
    addToCart(product, 1);
    setAddedItems((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [product.id]: false }));
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#f8faf9] flex flex-col text-gray-900">
      <Header />

      {/* Header Banner */}
      <div className="bg-white border-b border-gray-100 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 mb-1">
            <Link href="/" className="hover:text-[#2d7a4c]">Home</Link>
            <span>/</span>
            <span className="text-gray-900 font-bold">My Wishlist</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 flex items-center gap-2">
            <Heart className="w-7 h-7 text-rose-500 fill-rose-500" /> Saved Wishlist Items ({wishlistItems.length})
          </h1>
        </div>
      </div>

      {/* Wishlist Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full space-y-8">
        {wishlistItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 items-stretch">
            {wishlistItems.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-3xl border border-gray-100 p-4 space-y-3 hover:shadow-lg transition-all flex flex-col justify-between group h-full"
              >
                <div>
                  <div className="relative aspect-square w-full rounded-2xl overflow-hidden mb-3 bg-[#f4f6f5] shrink-0">
                    <img
                      src={product.image || product.main_image || "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=600&q=80"}
                      alt={product.name}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 select-none pointer-events-none"
                    />
                    <button
                      onClick={() => handleRemoveFromWishlist(product.id)}
                      className="absolute top-2.5 right-2.5 p-2 rounded-full bg-white/90 shadow-xs border border-gray-100 text-gray-400 hover:text-red-600 transition-all"
                      title="Remove from Wishlist"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                      {product.category}
                    </span>
                    <Link href={`/products/${product.slug}`}>
                      <h3 className="text-xs sm:text-sm font-extrabold text-gray-900 group-hover:text-[#2d7a4c] transition-colors line-clamp-1">
                        {product.name}
                      </h3>
                    </Link>
                    <div className="text-sm font-black text-gray-900">
                      ${(product.price / 100).toFixed(2)}
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex items-center gap-2">
                  <button
                    onClick={() => handleAddToCart(product)}
                    className={`w-full py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all ${
                      addedItems[product.id]
                        ? "bg-[#2d7a4c] text-white"
                        : "bg-[#eaf5ef] text-[#2d7a4c] hover:bg-[#2d7a4c] hover:text-white"
                    }`}
                  >
                    {addedItems[product.id] ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Added to Cart
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-3.5 h-3.5" /> Move to Cart
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-gray-100 p-12 text-center space-y-4 max-w-lg mx-auto">
            <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mx-auto">
              <Heart className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-extrabold text-gray-900">Your Wishlist is Empty</h3>
            <p className="text-xs text-gray-500">
              Save your favorite items while browsing to easily access or buy them later!
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2d7a4c] text-white font-bold text-xs shadow-md hover:bg-[#23633d] transition-all"
            >
              <ArrowLeft className="w-4 h-4" /> Explore Products
            </Link>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
