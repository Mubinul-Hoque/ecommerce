"use client";

import { useState } from "react";
import { Mail, Check } from "lucide-react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
    }
  };

  return (
    <section className="py-6 sm:py-8 bg-[#f8faf9] border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Forest Green Container matching Reference Design */}
        <div className="rounded-3xl bg-[#2d7a4c] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md text-white">
          {/* Left Content with Mail Icon */}
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-12 h-12 rounded-full bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
              <Mail className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                Subscribe to our newsletter
              </h2>
              <p className="text-xs sm:text-sm text-emerald-100 mt-0.5">
                Get the latest updates on new arrivals, exclusive offers and more.
              </p>
            </div>
          </div>

          {/* Right Input & Subscribe Button matching Reference Design */}
          {subscribed ? (
            <div className="px-4 py-2.5 rounded-xl bg-white/20 text-white text-xs font-bold flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-200" />
              <span>Subscribed successfully! Thank you.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-2.5 w-full md:w-auto">
              <input
                type="email"
                required
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full sm:w-64 bg-white text-gray-800 placeholder-gray-400 text-xs rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-300 transition-all"
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#1c4d30] hover:bg-[#153b24] text-white font-bold text-xs whitespace-nowrap transition-colors shadow-xs"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

