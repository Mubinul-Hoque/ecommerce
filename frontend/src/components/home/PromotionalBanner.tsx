"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Truck, Headphones, RotateCcw, ShieldCheck } from "lucide-react";

export function PromotionalBanner() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 12,
    minutes: 45,
    seconds: 30,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: 59, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-6 sm:py-8 bg-[#f8faf9] border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* 1. Side-by-Side Deal Banners matching Reference Design */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Banner: Summer Sale */}
          <div className="relative rounded-3xl bg-[#edf5f0] p-6 sm:p-8 flex items-center justify-between overflow-hidden shadow-xs border border-[#dcece2] h-[220px] sm:h-[240px]">
            <div className="space-y-3 z-10 max-w-[60%]">
              <span className="text-xs font-bold text-gray-700 tracking-wide block">
                Summer Sale
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">
                Up to <span className="text-[#2d7a4c]">50% OFF</span>
              </h3>
              <p className="text-xs text-gray-500 font-medium">On Selected Items</p>

              <div className="pt-2">
                <Link
                  href="/products?on_sale=true"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#2d7a4c] hover:bg-[#23633d] text-white font-bold text-xs shadow-sm transition-all"
                >
                  Shop Now <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Product Image */}
            <div className="w-32 h-32 sm:w-40 sm:h-40 shrink-0 flex items-center justify-center relative overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=500&q=80"
                alt="Summer Sale Bag & Accessories"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover rounded-2xl drop-shadow-md group-hover:scale-105 transition-transform"
              />
            </div>
          </div>

          {/* Right Banner: Deal Of The Day */}
          <div className="relative rounded-3xl bg-[#fbf5eb] p-6 sm:p-8 flex items-center justify-between overflow-hidden shadow-xs border border-[#f5e7d3] h-[220px] sm:h-[240px]">
            <div className="space-y-3 z-10 max-w-[60%]">
              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">
                  Deal Of The Day
                </h3>
                <p className="text-sm font-bold text-gray-700 mt-0.5">Hurry Up!</p>
              </div>

              {/* Countdown Timer Blocks */}
              <div className="flex items-center gap-2 pt-1">
                <div className="w-11 h-11 rounded-xl bg-[#f7eedd] flex flex-col items-center justify-center text-gray-900 border border-[#eee0ca]">
                  <span className="text-xs font-black leading-none">{String(timeLeft.hours).padStart(2, "0")}</span>
                  <span className="text-[8px] font-semibold text-gray-500 mt-0.5">Hours</span>
                </div>
                <div className="w-11 h-11 rounded-xl bg-[#f7eedd] flex flex-col items-center justify-center text-gray-900 border border-[#eee0ca]">
                  <span className="text-xs font-black leading-none">{String(timeLeft.minutes).padStart(2, "0")}</span>
                  <span className="text-[8px] font-semibold text-gray-500 mt-0.5">Mins</span>
                </div>
                <div className="w-11 h-11 rounded-xl bg-[#f7eedd] flex flex-col items-center justify-center text-gray-900 border border-[#eee0ca]">
                  <span className="text-xs font-black leading-none">{String(timeLeft.seconds).padStart(2, "0")}</span>
                  <span className="text-[8px] font-semibold text-gray-500 mt-0.5">Secs</span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/flash-sale"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#eab308] hover:bg-[#d97706] text-gray-950 font-bold text-xs shadow-sm transition-all"
                >
                  Shop Now <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Headphones / Gadget Image */}
            <div className="w-32 h-32 sm:w-40 sm:h-40 shrink-0 flex items-center justify-center relative overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=500&q=80"
                alt="Deal of the day Headphones"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover rounded-2xl drop-shadow-md group-hover:scale-105 transition-transform"
              />
            </div>
          </div>
        </div>

        {/* 2. Feature Badges Row matching Reference Design */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
          <div className="p-4 rounded-2xl bg-white border border-gray-100 flex items-center gap-3.5 shadow-2xs">
            <div className="w-11 h-11 rounded-full bg-[#eaf5ef] text-[#2d7a4c] flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-extrabold text-gray-900">Free Shipping</h4>
              <p className="text-[11px] text-gray-400">On orders over $50</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-gray-100 flex items-center gap-3.5 shadow-2xs">
            <div className="w-11 h-11 rounded-full bg-[#eaf5ef] text-[#2d7a4c] flex items-center justify-center shrink-0">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-extrabold text-gray-900">24/7 Support</h4>
              <p className="text-[11px] text-gray-400">We're here to help</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-gray-100 flex items-center gap-3.5 shadow-2xs">
            <div className="w-11 h-11 rounded-full bg-[#eaf5ef] text-[#2d7a4c] flex items-center justify-center shrink-0">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-extrabold text-gray-900">Easy Returns</h4>
              <p className="text-[11px] text-gray-400">30-day return policy</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-gray-100 flex items-center gap-3.5 shadow-2xs">
            <div className="w-11 h-11 rounded-full bg-[#eaf5ef] text-[#2d7a4c] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-extrabold text-gray-900">Secure Payment</h4>
              <p className="text-[11px] text-gray-400">100% secure checkout</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

