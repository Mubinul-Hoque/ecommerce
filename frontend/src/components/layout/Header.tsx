"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ShoppingBag,
  Heart,
  Search,
  User,
  Menu,
  X,
  Phone,
  Sparkles,
  ChevronDown,
  Layers,
  ShoppingBag as LeafIcon,
} from "lucide-react";
import { CATEGORIES, PRODUCTS } from "@/lib/mockData";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useAuth } from "@/context/AuthContext";
import { formatPrice } from "@/lib/utils";

export function Header() {
  const router = useRouter();
  const { totalItemsCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { user, logout } = useAuth();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const searchSuggestions =
    searchQuery.trim().length > 0
      ? PRODUCTS.filter((p) => {
          const cat = p.category || p.category_name || "";
          const brand = p.brand || p.brand_name || "";
          const query = searchQuery.toLowerCase();
          return (
            p.name.toLowerCase().includes(query) ||
            cat.toLowerCase().includes(query) ||
            brand.toLowerCase().includes(query)
          );
        }).slice(0, 5)
      : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setShowSuggestions(false);
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200/80 transition-all shadow-xs">
      {/* 1. Top Announcement Bar */}
      <div className="bg-[#eaf5ef] text-[#2d7a4c] px-4 py-1.5 text-xs font-semibold tracking-wide border-b border-[#d8ece0]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <span className="bg-[#2d7a4c] text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Special Offer
            </span>
            <span>
              Get <strong>FREE Delivery</strong> across Bangladesh on orders over ৳2,500! Code:{" "}
              <span className="font-bold underline">SHOUKHEENFREE</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-[11px] font-bold text-[#2d7a4c]">
            <span className="flex items-center gap-1">
              <Phone className="w-3 h-3" /> Helpline: +880 1700-000000
            </span>
            <span>|</span>
            <Link href="/track-order" className="hover:underline">
              Track Order
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Main Branding & Navigation Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
        {/* Brand Logo matching Reference */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
          <div className="w-9 h-9 rounded-xl bg-[#2d7a4c] text-white flex items-center justify-center font-black text-xl shadow-md shadow-[#2d7a4c]/20 group-hover:scale-105 transition-transform">
            <LeafIcon className="w-5 h-5 fill-white" />
          </div>
          <div className="flex items-baseline">
            <span className="text-2xl font-extrabold tracking-tight text-gray-900">
              Shoukheen<span className="text-[#2d7a4c]">.</span>
            </span>
          </div>
        </Link>

        {/* Center Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 text-xs font-bold text-gray-700 tracking-wide uppercase">
          <Link href="/" className="hover:text-[#2d7a4c] transition-colors">
            Home
          </Link>
          <Link href="/products" className="hover:text-[#2d7a4c] transition-colors">
            Shop
          </Link>

          {/* Categories Dropdown */}
          <div className="relative group py-2 flex items-center gap-1 cursor-pointer hover:text-[#2d7a4c] transition-colors">
            <span>Categories</span>
            <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-[#2d7a4c]" />
            <div className="absolute top-full left-0 w-56 bg-white border border-gray-100 rounded-2xl shadow-xl p-2 hidden group-hover:block z-50 text-xs font-semibold normal-case">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/categories/${cat.slug}`}
                  className="block px-3 py-2 rounded-xl text-gray-700 hover:bg-[#eaf5ef] hover:text-[#2d7a4c] transition-colors"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>

          <Link href="/flash-sale" className="hover:text-[#2d7a4c] transition-colors">
            Deals
          </Link>
          <div className="relative group py-2 flex items-center gap-1 cursor-pointer hover:text-[#2d7a4c] transition-colors">
            <span>Pages</span>
            <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-[#2d7a4c]" />
            <div className="absolute top-full left-0 w-48 bg-white border border-gray-100 rounded-2xl shadow-xl p-2 hidden group-hover:block z-50 text-xs font-semibold normal-case">
              <Link href="/brands" className="block px-3 py-2 rounded-xl text-gray-700 hover:bg-[#eaf5ef] hover:text-[#2d7a4c]">
                Featured Brands
              </Link>
              <Link href="/blog" className="block px-3 py-2 rounded-xl text-gray-700 hover:bg-[#eaf5ef] hover:text-[#2d7a4c]">
                Blog & Journal
              </Link>
              <Link href="/track-order" className="block px-3 py-2 rounded-xl text-gray-700 hover:bg-[#eaf5ef] hover:text-[#2d7a4c]">
                Track Order
              </Link>
            </div>
          </div>
        </nav>

        {/* Right Search Input & Icons (Matching Reference) */}
        <div className="flex items-center gap-3 sm:gap-5 shrink-0">
          {/* Search Bar Input with Live Suggestions */}
          <div className="hidden md:block relative w-56 lg:w-64">
            <form onSubmit={handleSearchSubmit} className="flex items-center relative">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onFocus={() => setShowSuggestions(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-800 placeholder-gray-400 text-xs rounded-full pl-4 pr-9 py-2 focus:outline-none focus:border-[#2d7a4c] focus:bg-white transition-all"
              />
              <button
                type="submit"
                className="absolute right-2.5 p-1 text-gray-500 hover:text-[#2d7a4c] transition-colors"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>

            {/* Live Search Suggestions Dropdown */}
            {showSuggestions && searchQuery.trim().length > 0 && (
              <div className="absolute top-full right-0 left-0 mt-2 bg-white border border-gray-100 rounded-2xl shadow-xl p-2 z-50 space-y-1">
                <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400 px-3 py-1">
                  Search Suggestions ({searchSuggestions.length})
                </div>
                {searchSuggestions.length > 0 ? (
                  searchSuggestions.map((item) => (
                    <Link
                      key={item.id}
                      href={`/products/${item.slug}`}
                      onClick={() => setShowSuggestions(false)}
                      className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-[#eaf5ef] transition-colors group"
                    >
                      <img src={item.image} alt={item.name} className="w-9 h-9 rounded-lg object-cover" />
                      <div className="overflow-hidden">
                        <h4 className="text-xs font-bold text-gray-800 group-hover:text-[#2d7a4c] truncate">
                          {item.name}
                        </h4>
                        <span className="text-[10px] text-gray-500 font-semibold">
                          {formatPrice(item.price)} • <span className="capitalize">{item.category || item.category_name || "General"}</span>
                        </span>
                      </div>
                    </Link>
                  ))
                ) : (
                  <div className="px-3 py-2 text-xs text-gray-500 italic">No products found for "{searchQuery}"</div>
                )}
                {searchSuggestions.length > 0 && (
                  <button
                    onClick={handleSearchSubmit}
                    className="w-full text-center py-2 text-xs font-bold text-[#2d7a4c] hover:underline border-t border-gray-100 mt-1"
                  >
                    View All Results →
                  </button>
                )}
              </div>
            )}
          </div>

          {/* User Profile / Auth */}
          {user ? (
            <div className="relative group">
              <button
                className="p-2 rounded-full text-gray-700 hover:bg-[#eaf5ef] hover:text-[#2d7a4c] transition-all flex items-center gap-1"
                aria-label="Account"
              >
                <User className="w-5 h-5" />
              </button>
              <div className="absolute top-full right-0 w-48 bg-white border border-gray-100 rounded-2xl shadow-xl p-2 hidden group-hover:block z-50 text-xs font-semibold">
                <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-gray-400 border-b border-gray-100 mb-1">
                  {user.name}
                  {user.roles?.[0] && (
                    <span className="ml-1 text-[#2d7a4c]">· {user.roles[0]}</span>
                  )}
                </div>
                {user.roles?.some(r => ["Super Admin","Store Manager","Inventory Staff","Support Staff"].includes(r)) && (
                  <Link href="/admin/dashboard" className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-[#2d7a4c] bg-[#eaf5ef] font-bold mb-1 hover:bg-[#d2f0df]">
                    ⚙️ Admin Panel
                  </Link>
                )}
                <Link href="/account" className="block px-3 py-2 rounded-xl text-gray-700 hover:bg-[#eaf5ef] hover:text-[#2d7a4c]">My Account</Link>
                <Link href="/account#orders" className="block px-3 py-2 rounded-xl text-gray-700 hover:bg-[#eaf5ef] hover:text-[#2d7a4c]">My Orders</Link>
                <button
                  onClick={() => logout()}
                  className="w-full text-left px-3 py-2 rounded-xl text-rose-600 hover:bg-rose-50 transition-colors"
                >
                  Sign Out
                </button>
              </div>
            </div>
          ) : (
            <Link
              href="/auth/login"
              aria-label="Account"
              className="p-2 rounded-full text-gray-700 hover:bg-[#eaf5ef] hover:text-[#2d7a4c] transition-all"
            >
              <User className="w-5 h-5" />
            </Link>
          )}

          {/* Wishlist (Left of Cart) */}
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="relative p-2 rounded-full text-gray-700 hover:bg-[#eaf5ef] hover:text-rose-500 transition-all flex items-center"
          >
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 rounded-full bg-[#2d7a4c] text-white font-bold text-[10px] flex items-center justify-center shadow-xs animate-scale-in">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Cart with Green Notification Badge */}
          <Link
            href="/cart"
            aria-label="Cart"
            className="relative p-2 rounded-full text-gray-700 hover:bg-[#eaf5ef] hover:text-[#2d7a4c] transition-all flex items-center"
          >
            <ShoppingBag className="w-5 h-5" />
            {totalItemsCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 rounded-full bg-[#2d7a4c] text-white font-bold text-[10px] flex items-center justify-center shadow-xs animate-scale-in">
                {totalItemsCount}
              </span>
            )}
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-gray-700 hover:bg-gray-100"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* 3. Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white px-4 py-4 space-y-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-800 placeholder-gray-400 text-sm rounded-full pl-4 pr-10 py-2 focus:outline-none focus:border-[#2d7a4c]"
            />
            <Search className="w-4 h-4 text-gray-400 absolute right-3 top-2.5" />
          </div>

          <div className="space-y-2 text-sm font-semibold text-gray-700">
            <Link href="/" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-xl hover:bg-[#eaf5ef] hover:text-[#2d7a4c]">
              Home
            </Link>
            <Link href="/products" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-xl hover:bg-[#eaf5ef] hover:text-[#2d7a4c]">
              Shop
            </Link>
            <Link href="/flash-sale" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-xl hover:bg-[#eaf5ef] hover:text-[#2d7a4c]">
              Deals
            </Link>
            <p className="text-xs uppercase font-extrabold tracking-wider text-gray-400 pt-2 px-1">Categories</p>
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={`/products?category=${cat.slug}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-xl bg-gray-50 text-gray-700 hover:text-[#2d7a4c]"
              >
                {cat.name} ({cat.itemCount})
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

