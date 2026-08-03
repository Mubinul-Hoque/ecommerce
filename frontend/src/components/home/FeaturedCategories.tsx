"use client";

import Link from "next/link";
import { ArrowRight, Smartphone, Sparkles, Gem, ShoppingBag, Home as HomeIcon, Gift, LayoutGrid } from "lucide-react";
import { CATEGORIES, Category } from "@/lib/mockData";

const iconMap: Record<string, React.ReactNode> = {
  Smartphone: <Smartphone className="w-7 h-7 sm:w-8 sm:h-8" />,
  Sparkles: <Sparkles className="w-7 h-7 sm:w-8 sm:h-8" />,
  Gem: <Gem className="w-7 h-7 sm:w-8 sm:h-8" />,
  ShoppingBag: <ShoppingBag className="w-7 h-7 sm:w-8 sm:h-8" />,
  Home: <HomeIcon className="w-7 h-7 sm:w-8 sm:h-8" />,
  Gift: <Gift className="w-7 h-7 sm:w-8 sm:h-8" />,
};

export function FeaturedCategories() {
  return (
    <section className="py-6 sm:py-8 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        {/* Categories Row matching Reference Design (Circular Icons) */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-4 sm:gap-6 justify-items-center">
          {CATEGORIES.map((cat: Category) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.slug}`}
              className="group flex flex-col items-center text-center space-y-3 cursor-pointer"
            >
              {/* Circular Icon Container */}
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#eaf5ef] text-[#2d7a4c] group-hover:bg-[#2d7a4c] group-hover:text-white transition-all duration-300 flex items-center justify-center shadow-xs group-hover:shadow-md group-hover:scale-105">
                {iconMap[cat.iconName] || <Sparkles className="w-7 h-7 sm:w-8 sm:h-8" />}
              </div>

              {/* Title & Item Count (Preserved) */}
              <div>
                <h3 className="text-xs sm:text-sm font-bold text-gray-900 group-hover:text-[#2d7a4c] transition-colors line-clamp-1">
                  {cat.name}
                </h3>
                <span className="text-[11px] font-medium text-gray-400 block mt-0.5">
                  {cat.itemCount} Items
                </span>
              </div>
            </Link>
          ))}

          {/* More Categories Circle */}
          <Link
            href="/categories"
            className="group flex flex-col items-center text-center space-y-3 cursor-pointer"
          >
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#eaf5ef] text-[#2d7a4c] group-hover:bg-[#2d7a4c] group-hover:text-white transition-all duration-300 flex items-center justify-center shadow-xs group-hover:shadow-md group-hover:scale-105">
              <LayoutGrid className="w-7 h-7 sm:w-8 sm:h-8" />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-gray-900 group-hover:text-[#2d7a4c] transition-colors">
                More
              </h3>
              <span className="text-[11px] font-medium text-gray-400 block mt-0.5">
                View All
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}

