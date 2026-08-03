"use client";

import { Star, ShieldCheck, ChevronRight } from "lucide-react";
import { REVIEWS } from "@/lib/mockData";

export function CustomerReviews() {
  const reviewsData = [
    {
      id: 1,
      author: "Emily Davis",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      comment: "Great quality products and fast delivery. The website is easy to use and has amazing collections!",
    },
    {
      id: 2,
      author: "Michael Brown",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      comment: "Excellent customer service and secure shopping experience. Highly recommend Shoukheen!",
    },
    {
      id: 3,
      author: "Jessica Wilson",
      avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      comment: "Absolutely love the product quality. Will definitely shop here again!",
    },
  ];

  return (
    <section className="py-6 sm:py-8 bg-[#f8faf9] border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header matching Reference Design */}
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-gray-900">What Our Customers Say</h2>
          <button className="p-1.5 rounded-full border border-gray-200 bg-white text-gray-600 hover:text-[#2d7a4c] hover:border-[#2d7a4c] transition-all shadow-2xs">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Customer Review Cards matching Reference Design */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {reviewsData.map((review) => (
            <div
              key={review.id}
              className="p-5 rounded-2xl border border-gray-100 bg-white shadow-2xs space-y-3"
            >
              {/* User Header */}
              <div className="flex items-center gap-3">
                <img
                  src={review.avatar}
                  alt={review.author}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-xs font-bold text-gray-900">{review.author}</h4>
                  <span className="text-[10px] text-gray-400 font-medium flex items-center gap-1 mt-0.5">
                    <ShieldCheck className="w-3 h-3 text-[#2d7a4c]" /> Verified Buyer
                  </span>
                </div>
              </div>

              {/* Star Rating */}
              <div className="flex items-center gap-0.5">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Comment */}
              <p className="text-xs text-gray-600 leading-relaxed font-normal">
                {review.comment}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

