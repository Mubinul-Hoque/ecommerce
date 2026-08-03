"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw, Home, HelpCircle } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Unhandled runtime error:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#f8faf9] flex flex-col text-gray-900">
      <Header />

      <main className="flex-1 max-w-3xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 flex flex-col justify-center items-center">
        <div className="w-full bg-white rounded-3xl border border-gray-100 p-8 sm:p-12 shadow-sm text-center space-y-6">
          <div className="w-20 h-20 rounded-3xl bg-rose-50 text-rose-500 flex items-center justify-center mx-auto shadow-xs">
            <AlertTriangle className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-700 font-extrabold text-[10px] tracking-wider uppercase">
              System Error
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900">Something Went Wrong</h1>
            <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto font-medium">
              An unexpected error occurred while loading this page. Our team has been notified and we are resolving it.
            </p>
          </div>

          <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => reset()}
              className="px-6 py-3 rounded-2xl bg-[#2d7a4c] hover:bg-[#23633d] text-white font-extrabold text-xs shadow-md transition-all flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" /> Try Again
            </button>
            <Link
              href="/"
              className="px-6 py-3 rounded-2xl bg-white border border-gray-200 text-gray-800 hover:border-[#2d7a4c] hover:text-[#2d7a4c] font-extrabold text-xs transition-all flex items-center gap-2"
            >
              <Home className="w-4 h-4" /> Return to Homepage
            </Link>
          </div>

          <div className="pt-4 text-xs font-medium text-gray-400 flex items-center justify-center gap-1">
            <HelpCircle className="w-3.5 h-3.5" /> Need help?{" "}
            <Link href="/contact" className="text-[#2d7a4c] font-bold hover:underline">
              Contact Support
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
