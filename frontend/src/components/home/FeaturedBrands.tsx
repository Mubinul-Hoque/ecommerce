"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

const DEMO_BRANDS = [
  {
    id: 1,
    name: "SONY",
    slug: "sony",
    logoSvg: (
      <svg className="h-5 sm:h-6 w-auto fill-current" viewBox="0 0 120 30">
        <text x="0" y="23" fontFamily="Arial, Helvetica, sans-serif" fontSize="24" fontWeight="900" letterSpacing="4">SONY</text>
      </svg>
    ),
  },
  {
    id: 2,
    name: "SAMSUNG",
    slug: "samsung",
    logoSvg: (
      <svg className="h-5 sm:h-6 w-auto fill-current" viewBox="0 0 150 30">
        <text x="0" y="22" fontFamily="Arial, Helvetica, sans-serif" fontSize="21" fontWeight="900" letterSpacing="2.5">SAMSUNG</text>
      </svg>
    ),
  },
  {
    id: 3,
    name: "NIKE",
    slug: "nike",
    logoSvg: (
      <svg className="h-6 sm:h-7 w-auto fill-current" viewBox="0 0 60 30">
        <path d="M 5,23 C 18,13 38,6 55,2 C 37,16 23,24 13,26 C 9,27 4,26 5,23 Z" />
      </svg>
    ),
  },
  {
    id: 4,
    name: "ADIDAS",
    slug: "adidas",
    logoSvg: (
      <div className="flex flex-col items-center">
        <svg className="h-5 sm:h-6 w-auto fill-current" viewBox="0 0 45 25">
          <polygon points="5,23 15,23 25,6 15,6" />
          <polygon points="17,23 27,23 37,2 27,2" />
          <polygon points="29,23 39,23 49,-2 39,-2" />
        </svg>
        <span className="text-[10px] font-black tracking-widest leading-none mt-0.5">adidas</span>
      </div>
    ),
  },
  {
    id: 5,
    name: "PHILIPS",
    slug: "philips",
    logoSvg: (
      <svg className="h-5 sm:h-6 w-auto fill-current" viewBox="0 0 140 30">
        <text x="0" y="22" fontFamily="Arial, Helvetica, sans-serif" fontSize="21" fontWeight="900" letterSpacing="3">PHILIPS</text>
      </svg>
    ),
  },
  {
    id: 6,
    name: "boAt",
    slug: "boat",
    logoSvg: (
      <div className="flex items-center gap-1">
        <svg className="h-5 w-auto fill-current" viewBox="0 0 24 24">
          <path d="M12 2L4 18h16L12 2zm0 4l5.5 11h-11L12 6z" />
        </svg>
        <span className="text-base sm:text-lg font-black tracking-tight">boAt</span>
      </div>
    ),
  },
];

export function FeaturedBrands() {
  return (
    <section className="py-6 sm:py-8 bg-[#f8faf9] border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header matching Reference Design */}
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-gray-900">Top Brands</h2>
          <div className="flex items-center gap-2">
            <button className="p-1.5 rounded-full border border-gray-200 bg-white text-gray-600 hover:text-[#2d7a4c] hover:border-[#2d7a4c] transition-all shadow-2xs">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="p-1.5 rounded-full border border-gray-200 bg-white text-gray-600 hover:text-[#2d7a4c] hover:border-[#2d7a4c] transition-all shadow-2xs">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Brand Logos Row matching Reference Design */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {DEMO_BRANDS.map((brand) => (
            <Link
              key={brand.id}
              href={`/brands/${brand.slug}`}
              className="py-5 px-4 rounded-2xl border border-gray-100 bg-white hover:border-gray-200 hover:shadow-xs transition-all flex flex-col items-center justify-center text-center text-gray-800 hover:text-[#2d7a4c] group min-h-[80px]"
            >
              <div className="transition-transform group-hover:scale-105">
                {brand.logoSvg}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}


