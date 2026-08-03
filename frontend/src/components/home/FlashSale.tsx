"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Flame, ArrowRight, Clock } from "lucide-react";
import { PRODUCTS } from "@/lib/mockData";
import { ProductCard } from "./ProductCard";

export function FlashSale() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 8,
    minutes: 42,
    seconds: 15,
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

  const flashSaleProducts = PRODUCTS.filter((p) => p.isFlashSale);

  return (
    <section className="py-6 sm:py-8 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Flash Sale Header with Timer */}
        <div className="p-6 rounded-2xl bg-[#eaf5ef] border border-[#d2e8db] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-12 h-12 rounded-2xl bg-[#2d7a4c] flex items-center justify-center text-white shadow-md shadow-[#2d7a4c]/20">
              <Flame className="w-6 h-6 fill-white" />
            </div>
            <div>
              <div className="flex items-center justify-center md:justify-start gap-2">
                <span className="bg-[#2d7a4c] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  Limited Time Only
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 mt-1">
                Flash Sale <span className="text-[#2d7a4c]">Deals</span>
              </h2>
              <p className="text-xs text-gray-600 mt-0.5">
                Huge discounts on selected products. Grab before stock ends!
              </p>
            </div>
          </div>

          {/* Countdown Clock Box */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs text-gray-600 font-bold mr-1">
              <Clock className="w-4 h-4 text-[#2d7a4c]" /> Ends In:
            </div>

            <div className="flex items-center gap-2 font-bold text-gray-900">
              <div className="w-11 h-11 rounded-xl bg-white border border-gray-200 flex flex-col items-center justify-center shadow-2xs">
                <span className="text-sm font-extrabold leading-none text-[#2d7a4c]">{String(timeLeft.hours).padStart(2, "0")}</span>
                <span className="text-[8px] uppercase font-semibold text-gray-400 mt-0.5">Hours</span>
              </div>
              <span className="text-lg text-[#2d7a4c] font-black">:</span>
              <div className="w-11 h-11 rounded-xl bg-white border border-gray-200 flex flex-col items-center justify-center shadow-2xs">
                <span className="text-sm font-extrabold leading-none text-[#2d7a4c]">{String(timeLeft.minutes).padStart(2, "0")}</span>
                <span className="text-[8px] uppercase font-semibold text-gray-400 mt-0.5">Mins</span>
              </div>
              <span className="text-lg text-[#2d7a4c] font-black">:</span>
              <div className="w-11 h-11 rounded-xl bg-white border border-gray-200 flex flex-col items-center justify-center shadow-2xs">
                <span className="text-sm font-extrabold leading-none text-[#2d7a4c]">{String(timeLeft.seconds).padStart(2, "0")}</span>
                <span className="text-[8px] uppercase font-semibold text-gray-400 mt-0.5">Secs</span>
              </div>
            </div>

            <Link
              href="/flash-sale"
              className="ml-4 hidden lg:inline-flex items-center gap-1 text-xs font-bold text-[#2d7a4c] hover:underline"
            >
              View All Deals <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5 items-stretch">
          {flashSaleProducts.map((product) => (
            <ProductCard key={product.id} product={product} showStockProgress={true} />
          ))}
        </div>
      </div>
    </section>
  );
}

