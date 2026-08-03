"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Compass,
  Search,
  Home,
  ShoppingBag,
  ArrowRight,
  HelpCircle,
  Package,
  Sparkles,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function NotFound() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8faf9] flex flex-col text-gray-900">
      <Header />

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 flex flex-col justify-center items-center">
        {/* Main 404 Card */}
        <div className="w-full bg-white rounded-3xl border border-gray-100 p-8 sm:p-12 shadow-sm text-center space-y-8 relative overflow-hidden">
          {/* Subtle Ambient Background Accents */}
          <div className="absolute -top-24 -left-24 w-60 h-60 bg-[#eaf5ef] rounded-full blur-3xl opacity-70 pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-60 h-60 bg-emerald-100/50 rounded-full blur-3xl opacity-70 pointer-events-none" />

          {/* 404 Badge & Icon */}
          <div className="relative inline-flex flex-col items-center">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-[#eaf5ef] text-[#2d7a4c] flex items-center justify-center shadow-xs mb-3 transition-transform hover:scale-105">
              <Compass className="w-10 h-10 sm:w-12 sm:h-12 animate-pulse" />
            </div>
            <span className="px-3.5 py-1 rounded-full bg-[#2d7a4c] text-white font-black text-xs tracking-wider uppercase shadow-xs">
              Error 404
            </span>
          </div>

          {/* Title & Description */}
          <div className="max-w-md mx-auto space-y-2">
            <h1 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
              Page Lost in Craft Space
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 font-medium leading-relaxed">
              We couldn&apos;t find the page you were looking for. It might have been moved, renamed, or is temporarily unavailable.
            </p>
          </div>

          {/* Quick Search Bar */}
          <form onSubmit={handleSearch} className="max-w-md mx-auto relative">
            <input
              type="text"
              placeholder="Search products, brands, categories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 text-xs sm:text-sm rounded-2xl pl-4 pr-12 py-3.5 focus:outline-none focus:border-[#2d7a4c] transition-all shadow-2xs font-medium"
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-[#2d7a4c] hover:bg-[#23633d] text-white transition-all shadow-xs"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>

          {/* Navigation Action Buttons */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="px-6 py-3 rounded-2xl bg-[#2d7a4c] hover:bg-[#23633d] text-white font-extrabold text-xs shadow-md transition-all flex items-center gap-2"
            >
              <Home className="w-4 h-4" /> Go to Homepage
            </Link>
            <Link
              href="/products"
              className="px-6 py-3 rounded-2xl bg-white border border-gray-200 text-gray-800 hover:border-[#2d7a4c] hover:text-[#2d7a4c] font-extrabold text-xs transition-all flex items-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" /> Browse Catalog <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Popular Quick Destinations Grid */}
          <div className="pt-6 border-t border-gray-100">
            <p className="text-[11px] font-black uppercase tracking-wider text-gray-400 mb-4">
              Or Explore Popular Destinations
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
              {[
                { label: "All Categories", href: "/categories", icon: Package, desc: "Explore collections" },
                { label: "Track Your Order", href: "/track-order", icon: Sparkles, desc: "Live order updates" },
                { label: "Help & FAQ", href: "/faq", icon: HelpCircle, desc: "Instant answers" },
                { label: "Contact Us", href: "/contact", icon: ArrowRight, desc: "Get in touch" },
              ].map(({ label, href, icon: Icon, desc }) => (
                <Link
                  key={label}
                  href={href}
                  className="p-3.5 rounded-2xl border border-gray-100 hover:border-[#2d7a4c] hover:bg-[#eaf5ef]/40 transition-all group"
                >
                  <div className="w-8 h-8 rounded-xl bg-[#eaf5ef] text-[#2d7a4c] flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="text-xs font-bold text-gray-900 group-hover:text-[#2d7a4c]">{label}</div>
                  <div className="text-[10px] text-gray-400 font-medium">{desc}</div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
