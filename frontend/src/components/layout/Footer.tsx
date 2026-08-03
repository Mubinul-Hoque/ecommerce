"use client";

import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  ShoppingBag as LeafIcon,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white text-gray-600 border-t border-gray-100 mt-auto text-xs">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
        {/* Brand Info */}
        <div className="lg:col-span-2 space-y-3">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#2d7a4c] text-white flex items-center justify-center font-bold text-lg">
              <LeafIcon className="w-4 h-4 fill-white" />
            </div>
            <span className="text-xl font-extrabold text-gray-900">
              Shoukheen<span className="text-[#2d7a4c]">.</span>
            </span>
          </Link>

          <p className="text-xs text-gray-500 leading-relaxed max-w-sm">
            Your trusted destination for premium electronics, fashion, arts & crafts, leather goods, and home decor carefully curated for quality and style.
          </p>

          <div className="space-y-1.5 text-xs text-gray-600 font-medium pt-1">
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#2d7a4c]" />
              <span>+880 1700-000000</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-[#2d7a4c]" />
              <span>support@shoukheen.com</span>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-3">
          <h4 className="text-xs uppercase font-extrabold text-gray-900 tracking-wider">Navigation</h4>
          <ul className="space-y-2 font-medium">
            <li><Link href="/" className="hover:text-[#2d7a4c] transition-colors">Home</Link></li>
            <li><Link href="/products" className="hover:text-[#2d7a4c] transition-colors">Shop All</Link></li>
            <li><Link href="/flash-sale" className="hover:text-[#2d7a4c] transition-colors">Deals & Offers</Link></li>
            <li><Link href="/brands" className="hover:text-[#2d7a4c] transition-colors">Featured Brands</Link></li>
            <li><Link href="/blog" className="hover:text-[#2d7a4c] transition-colors">Blog</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div className="space-y-3">
          <h4 className="text-xs uppercase font-extrabold text-gray-900 tracking-wider">Categories</h4>
          <ul className="space-y-2 font-medium">
            <li><Link href="/products?category=electronics" className="hover:text-[#2d7a4c] transition-colors">Electronics</Link></li>
            <li><Link href="/products?category=fashion" className="hover:text-[#2d7a4c] transition-colors">Fashion</Link></li>
            <li><Link href="/products?category=decor" className="hover:text-[#2d7a4c] transition-colors">Home & Living</Link></li>
            <li><Link href="/products?category=crafts" className="hover:text-[#2d7a4c] transition-colors">Arts & Crafts</Link></li>
            <li><Link href="/products?category=bags" className="hover:text-[#2d7a4c] transition-colors">Bags & Accessories</Link></li>
          </ul>
        </div>

        {/* Support & Care */}
        <div className="space-y-3">
          <h4 className="text-xs uppercase font-extrabold text-gray-900 tracking-wider">Customer Care</h4>
          <ul className="space-y-2 font-medium">
            <li><Link href="/track-order" className="hover:text-[#2d7a4c] transition-colors">Track Order</Link></li>
            <li><Link href="/shipping-policy" className="hover:text-[#2d7a4c] transition-colors">Shipping Info</Link></li>
            <li><Link href="/return-policy" className="hover:text-[#2d7a4c] transition-colors">Returns & Refunds</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-[#2d7a4c] transition-colors">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-[#2d7a4c] transition-colors">Terms of Service</Link></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-100 bg-[#f8faf9] py-5 text-xs text-gray-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p>© 2026 Shoukheen Enterprise. All rights reserved.</p>
          <div className="flex items-center gap-2 font-semibold text-[10px]">
            <span className="px-2 py-0.5 rounded bg-white border border-gray-200 text-gray-600">bKash</span>
            <span className="px-2 py-0.5 rounded bg-white border border-gray-200 text-gray-600">Nagad</span>
            <span className="px-2 py-0.5 rounded bg-white border border-gray-200 text-gray-600">Visa / MC</span>
            <span className="px-2 py-0.5 rounded bg-white border border-gray-200 text-[#2d7a4c]">Cash on Delivery</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

