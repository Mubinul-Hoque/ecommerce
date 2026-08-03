"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Trash2,
  Heart,
  Plus,
  Minus,
  ArrowRight,
  ShieldCheck,
  Truck,
  Tag,
  Check,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";
import { PRODUCTS, Product } from "@/lib/mockData";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { formatPrice } from "@/lib/utils";
import { DHAKA_DELIVERY_CHARGE, OUTSIDE_DELIVERY_CHARGE } from "@/lib/constants";

export default function CartPage() {
  const { cartItems, addToCart, removeFromCart, updateQuantity, subtotalPrice } = useCart();
  const { wishlistItems, toggleWishlist } = useWishlist();

  // Coupon Code State
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discountPercent: number } | null>(null);
  const [couponError, setCouponError] = useState("");

  // Shipping Method State
  const [shippingMethod, setShippingMethod] = useState<"standard" | "express">("standard");

  // Quantity Handlers
  const handleUpdateQuantity = (productId: number, delta: number) => {
    const item = cartItems.find((i) => i.product.id === productId);
    if (item) {
      updateQuantity(productId, Math.max(1, item.quantity + delta));
    }
  };

  // Remove Item
  const handleRemoveItem = (productId: number) => {
    removeFromCart(productId);
  };

  // Save for Later
  const handleSaveForLater = (item: any) => {
    removeFromCart(item.product.id);
    toggleWishlist(item.product);
  };

  // Apply Coupon Logic
  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError("");
    const code = couponInput.trim().toUpperCase();

    if (code === "SHOUKHEENFREE" || code === "SHOUKHEEN10") {
      setAppliedCoupon({ code, discountPercent: 10 });
      setCouponInput("");
    } else if (code === "SAVE20") {
      setAppliedCoupon({ code, discountPercent: 20 });
      setCouponInput("");
    } else {
      setCouponError("Invalid coupon code. Try SHOUKHEEN10 or SAVE20.");
    }
  };

  // Financial Calculations (BDT)
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  // Coupon Discount
  const discount = appliedCoupon
    ? (subtotal * appliedCoupon.discountPercent) / 100
    : 0;

  // Shipping Cost: Free over ৳2,500, else ৳60 for standard (Dhaka), ৳120 for express/outside
  const isFreeShippingEligible = subtotal >= 2500;
  const shippingCost = isFreeShippingEligible
    ? 0
    : shippingMethod === "standard"
    ? DHAKA_DELIVERY_CHARGE
    : OUTSIDE_DELIVERY_CHARGE;

  // Tax Calculation (5% estimated VAT)
  const tax = (subtotal - discount) * 0.05;

  // Grand Total
  const grandTotal = subtotal - discount + shippingCost + tax;

  return (
    <div className="min-h-screen bg-[#f8faf9] flex flex-col text-gray-900">
      <Header />

      {/* Header Banner */}
      <div className="bg-white border-b border-gray-100 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 mb-1">
            <Link href="/" className="hover:text-[#2d7a4c]">Home</Link>
            <span>/</span>
            <span className="text-gray-900 font-bold">Shopping Cart</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 flex items-center gap-2">
            <ShoppingBag className="w-7 h-7 text-[#2d7a4c]" /> Your Shopping Cart ({cartItems.length})
          </h1>
        </div>
      </div>

      {/* Main Cart Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full space-y-10">
        {cartItems.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Items Column */}
            <div className="lg:col-span-8 space-y-6">
              {/* Free Shipping Alert Bar */}
              <div className="p-4 rounded-2xl bg-[#eaf5ef] border border-[#d2e8db] flex items-center justify-between gap-4 text-xs">
                <div className="flex items-center gap-2 text-[#2d7a4c] font-bold">
                  <Truck className="w-5 h-5 shrink-0" />
                  {isFreeShippingEligible ? (
                    <span>🎉 Congratulations! You qualify for <strong>FREE Express Delivery</strong>!</span>
                  ) : (
                    <span>
                      Add <strong>{formatPrice(2500 - subtotal)}</strong> more to get <strong>FREE Delivery</strong> across Bangladesh!
                    </span>
                  )}
                </div>
              </div>

              {/* Cart Items List */}
              <div className="bg-white rounded-3xl border border-gray-100 divide-y divide-gray-100 shadow-2xs overflow-hidden">
                {cartItems.map((item) => (
                  <div key={item.product.id} className="p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    {/* Image & Title */}
                    <div className="flex items-center gap-4 flex-1">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-20 h-20 rounded-2xl object-cover border border-gray-100 shrink-0"
                      />
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                          {item.product.category}
                        </span>
                        <Link href={`/products/${item.product.slug}`}>
                          <h3 className="text-sm font-extrabold text-gray-900 hover:text-[#2d7a4c] transition-colors line-clamp-1">
                            {item.product.name}
                          </h3>
                        </Link>
                        <div className="flex items-center gap-3 text-xs text-gray-500 font-medium">
                          <span>Color: <strong className="text-gray-800">{item.selectedColor || "Black"}</strong></span>
                          <span>•</span>
                          <span>Size: <strong className="text-gray-800">{item.selectedSize || "Standard"}</strong></span>
                        </div>
                        <div className="text-xs font-bold text-[#2d7a4c] pt-0.5">
                          {formatPrice(item.product.price)} each
                        </div>
                      </div>
                    </div>

                    {/* Quantity Selector & Item Total */}
                    <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-100">
                      {/* Quantity Buttons */}
                      <div className="flex items-center rounded-xl border border-gray-200 bg-white p-1 shadow-2xs">
                        <button
                          onClick={() => handleUpdateQuantity(item.product.id, -1)}
                          className="p-1.5 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center font-extrabold text-xs text-gray-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => handleUpdateQuantity(item.product.id, 1)}
                          className="p-1.5 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Total Price */}
                      <div className="text-right min-w-[70px]">
                        <span className="text-sm font-black text-gray-900">
                          {formatPrice(item.product.price * item.quantity)}
                        </span>
                      </div>

                      {/* Actions (Save for Later & Remove) */}
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleSaveForLater(item)}
                          title="Save for Later"
                          className="p-2 rounded-xl text-gray-400 hover:text-rose-500 hover:bg-rose-50 transition-all text-xs font-bold flex items-center gap-1"
                        >
                          <Heart className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleRemoveItem(item.product.id)}
                          title="Remove Product"
                          className="p-2 rounded-xl text-gray-400 hover:text-red-600 hover:bg-red-50 transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Saved for Later Section */}
              {wishlistItems.length > 0 && (
                <div className="space-y-4 pt-4">
                  <h3 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
                    <Heart className="w-5 h-5 text-rose-500 fill-rose-500" /> Saved Wishlist Items ({wishlistItems.length})
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {wishlistItems.map((product) => (
                      <div key={product.id} className="p-4 rounded-2xl bg-white border border-gray-100 flex items-center justify-between gap-4 shadow-2xs">
                        <div className="flex items-center gap-3">
                          <img src={product.image} alt={product.name} className="w-14 h-14 rounded-xl object-cover border border-gray-100" />
                          <div>
                            <h4 className="text-xs font-bold text-gray-900 line-clamp-1">{product.name}</h4>
                            <span className="text-xs font-extrabold text-[#2d7a4c]">{formatPrice(product.price)}</span>
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            addToCart(product, 1);
                            toggleWishlist(product);
                          }}
                          className="px-3 py-1.5 rounded-xl bg-[#eaf5ef] hover:bg-[#2d7a4c] text-[#2d7a4c] hover:text-white font-bold text-xs transition-all whitespace-nowrap"
                        >
                          Move to Cart
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Summary Column */}
            <div className="lg:col-span-4 space-y-6">
              {/* Cart Summary Box */}
              <div className="bg-white rounded-3xl border border-gray-100 p-6 space-y-6 shadow-xs">
                <h3 className="text-lg font-extrabold text-gray-900 border-b border-gray-100 pb-4">
                  Order Summary
                </h3>

                {/* Coupon Code Section */}
                <form onSubmit={handleApplyCoupon} className="space-y-2">
                  <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-[#2d7a4c]" /> Have a Coupon Code?
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="e.g. SHOUKHEEN10"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      className="flex-1 bg-[#f4f6f5] border border-gray-200 text-xs rounded-xl px-3 py-2.5 text-gray-800 font-bold uppercase placeholder-gray-400 focus:outline-none focus:border-[#2d7a4c]"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2.5 rounded-xl bg-[#2d7a4c] hover:bg-[#23633d] text-white text-xs font-bold transition-all shadow-xs"
                    >
                      Apply
                    </button>
                  </div>
                  {appliedCoupon && (
                    <div className="text-xs text-[#2d7a4c] font-bold flex items-center gap-1 pt-1">
                      <Check className="w-3.5 h-3.5" /> Coupon "{appliedCoupon.code}" Applied ({appliedCoupon.discountPercent}% OFF)
                    </div>
                  )}
                  {couponError && (
                    <div className="text-xs text-rose-500 font-bold flex items-center gap-1 pt-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {couponError}
                    </div>
                  )}
                </form>

                {/* Shipping Method Selector */}
                <div className="space-y-2 pt-2 border-t border-gray-100">
                  <span className="text-xs font-bold text-gray-700 block">Select Shipping Option:</span>
                  <div className="space-y-2">
                    <label className="flex items-center justify-between p-3 rounded-xl border border-gray-200 cursor-pointer hover:border-[#2d7a4c] text-xs">
                      <div className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="shipping"
                          checked={shippingMethod === "standard"}
                          onChange={() => setShippingMethod("standard")}
                          className="accent-[#2d7a4c]"
                        />
                        <span className="font-bold text-gray-800">Standard Shipping (2-3 Days)</span>
                      </div>
                      <span className="font-extrabold text-gray-900">
                        {isFreeShippingEligible ? "FREE" : formatPrice(DHAKA_DELIVERY_CHARGE)}
                      </span>
                    </label>
                    <label className="flex items-center justify-between p-3 rounded-xl border border-gray-200 cursor-pointer hover:border-[#2d7a4c] text-xs">
                      <div className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="shipping"
                          checked={shippingMethod === "express"}
                          onChange={() => setShippingMethod("express")}
                          className="accent-[#2d7a4c]"
                        />
                        <span className="font-bold text-gray-800">Express Delivery (24 Hours)</span>
                      </div>
                      <span className="font-extrabold text-gray-900">
                        {isFreeShippingEligible ? "FREE" : formatPrice(OUTSIDE_DELIVERY_CHARGE)}
                      </span>
                    </label>
                  </div>
                </div>

                {/* Price Calculation Breakdown */}
                <div className="space-y-2.5 pt-4 border-t border-gray-100 text-xs font-semibold">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span className="font-bold text-gray-900">{formatPrice(subtotal)}</span>
                  </div>

                  {appliedCoupon && (
                    <div className="flex justify-between text-[#2d7a4c]">
                      <span>Coupon Discount ({appliedCoupon.discountPercent}%)</span>
                      <span className="font-bold">-{formatPrice(discount)}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-gray-600">
                    <span>Shipping Fee</span>
                    <span className="font-bold text-gray-900">
                      {shippingCost === 0 ? "FREE" : formatPrice(shippingCost)}
                    </span>
                  </div>

                  <div className="flex justify-between text-gray-600">
                    <span>Estimated VAT / Tax (5%)</span>
                    <span className="font-bold text-gray-900">{formatPrice(tax)}</span>
                  </div>

                  <div className="flex justify-between text-base font-black text-gray-900 pt-3 border-t border-gray-200">
                    <span>Total Amount</span>
                    <span className="text-[#2d7a4c]">{formatPrice(grandTotal)}</span>
                  </div>
                </div>

                {/* Estimated Delivery Notice */}
                <div className="p-3.5 rounded-2xl bg-[#f4f6f5] text-[11px] text-gray-600 font-medium space-y-1">
                  <div className="font-bold text-gray-900 flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-[#2d7a4c]" /> Estimated Delivery:
                  </div>
                  <p>Orders placed today will be delivered by <strong>Tomorrow, 5:00 PM</strong>.</p>
                </div>

                {/* Proceed to Checkout CTA */}
                <Link
                  href="/checkout"
                  className="w-full py-4 px-6 rounded-2xl bg-[#2d7a4c] hover:bg-[#23633d] text-white font-extrabold text-sm flex items-center justify-center gap-2 transition-all shadow-md shadow-[#2d7a4c]/20 text-center"
                >
                  Proceed to Checkout <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-gray-100 p-12 text-center space-y-4 max-w-lg mx-auto">
            <div className="w-16 h-16 rounded-full bg-[#eaf5ef] text-[#2d7a4c] flex items-center justify-center mx-auto">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-extrabold text-gray-900">Your Shopping Cart is Empty</h3>
            <p className="text-xs text-gray-500">
              Looks like you haven't added any products to your cart yet. Explore our handcrafted crafts and electronic gadgets catalog!
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2d7a4c] text-white font-bold text-xs shadow-md hover:bg-[#23633d] transition-all"
            >
              <ArrowLeft className="w-4 h-4" /> Explore Shop Catalog
            </Link>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
