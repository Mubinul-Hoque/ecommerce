"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, ShoppingBag, Star, Check, Zap } from "lucide-react";
import { Product } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

interface ProductCardProps {
  product: Product;
  showStockProgress?: boolean;
  showBuyNow?: boolean;
}

export function ProductCard({
  product,
  showStockProgress = false,
  showBuyNow = false,
}: ProductCardProps) {
  const router = useRouter();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [isAdded, setIsAdded] = useState(false);
  const isWishlisted = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product, 1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product, 1);
    router.push(`/checkout?product=${product.slug}`);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleWishlist(product);
  };

  const soldPercentage =
    product.stockSold && product.totalStock
      ? Math.round((product.stockSold / product.totalStock) * 100)
      : 0;

  return (
    <div className="group relative rounded-2xl border border-gray-100 bg-white hover:shadow-lg transition-all duration-300 flex flex-col justify-between p-3.5 sm:p-4 h-full">
      <div>
        {/* Image & Badges Container — Fixed Aspect Ratio */}
        <div className="relative aspect-square w-full rounded-xl overflow-hidden mb-3 bg-[#f4f6f5] shrink-0">
          <img
            src={product.image || product.main_image || "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=600&q=80"}
            alt={product.name}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 select-none pointer-events-none"
          />

          {/* Badges Top Left */}
          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 z-10">
            {product.discountPercentage ? (
              <span className="px-2 py-0.5 rounded-md bg-[#2d7a4c] text-white font-bold text-[10px] uppercase tracking-wider shadow-xs">
                -{product.discountPercentage}%
              </span>
            ) : product.isNew ? (
              <span className="px-2 py-0.5 rounded-md bg-[#2d7a4c] text-white font-bold text-[10px] uppercase tracking-wider shadow-xs">
                NEW
              </span>
            ) : null}
          </div>

          {/* Wishlist Button Top Right */}
          <button
            onClick={handleToggleWishlist}
            aria-label="Wishlist"
            className={`absolute top-2.5 right-2.5 p-1.5 rounded-full bg-white/90 shadow-xs border border-gray-100 transition-all z-10 ${
              isWishlisted ? "text-rose-500" : "text-gray-400 hover:text-rose-500"
            }`}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? "fill-rose-500" : ""}`} />
          </button>
        </div>

        {/* Details Content */}
        <div className="space-y-1.5">
          {/* Brand/Category */}
          <span className="text-[11px] text-gray-400 font-medium capitalize block">
            {product.category || product.brand}
          </span>

          {/* Title */}
          <Link href={`/products/${product.slug}`}>
            <h3 className="text-xs sm:text-sm font-bold text-gray-900 group-hover:text-[#2d7a4c] transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>

          {/* Price & Struck-Through Original Price */}
          <div className="flex items-baseline gap-2 pt-0.5">
            <span className="text-sm sm:text-base font-extrabold text-gray-900">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-gray-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          {/* Star Rating & Review Count */}
          <div className="flex items-center gap-1 pt-1 text-xs">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < Math.floor(product.rating || 5)
                      ? "text-amber-400 fill-amber-400"
                      : "text-gray-200 fill-gray-200"
                  }`}
                />
              ))}
            </div>
            <span className="text-gray-400 text-[11px] font-medium ml-1">
              ({product.reviewCount || product.review_count || 0})
            </span>
          </div>

          {/* Stock Progress Bar (if Flash Sale) */}
          {showStockProgress && product.totalStock && (
            <div className="pt-2 space-y-1">
              <div className="flex items-center justify-between text-[10px] font-semibold text-gray-500">
                <span>Sold: {product.stockSold}/{product.totalStock}</span>
                <span className="text-[#2d7a4c] font-bold">{soldPercentage}%</span>
              </div>
              <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#2d7a4c] rounded-full transition-all"
                  style={{ width: `${soldPercentage}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Buttons Action Area */}
      <div className="pt-3 flex items-center gap-1.5 sm:gap-2">
        <button
          onClick={handleAddToCart}
          className={`py-2 px-2 sm:px-2.5 rounded-xl font-bold text-[10px] sm:text-[11px] whitespace-nowrap flex items-center justify-center gap-1 transition-all ${
            showBuyNow ? "flex-[1.2]" : "w-full"
          } ${
            isAdded
              ? "bg-[#2d7a4c] text-white"
              : "bg-[#eaf5ef] text-[#2d7a4c] hover:bg-[#2d7a4c] hover:text-white"
          }`}
        >
          {isAdded ? (
            <>
              <Check className="w-3.5 h-3.5 shrink-0" /> Added
            </>
          ) : (
            <>
              <ShoppingBag className="w-3.5 h-3.5 shrink-0" /> Add to Cart
            </>
          )}
        </button>

        {showBuyNow && (
          <button
            onClick={handleBuyNow}
            className="flex-1 py-2 px-2 sm:px-3 rounded-xl font-extrabold text-[10px] sm:text-[11px] bg-[#2d7a4c] hover:bg-[#23633d] text-white flex items-center justify-center gap-1 transition-all shadow-md shadow-[#2d7a4c]/20 whitespace-nowrap"
          >
            <Zap className="w-3.5 h-3.5 fill-amber-300 text-amber-300 shrink-0" /> Buy Now
          </button>
        )}
      </div>
    </div>
  );
}


