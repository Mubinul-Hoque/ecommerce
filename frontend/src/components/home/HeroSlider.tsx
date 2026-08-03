"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import { HERO_SLIDES } from "@/lib/mockData";

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const slide = HERO_SLIDES[currentSlide];

  return (
    <div className="relative overflow-hidden bg-[#f4f6f5] border-b border-gray-100 h-[380px] sm:h-[420px] lg:h-[450px] flex items-center">
      {/* Background Soft Decorative Shape */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#eaf5ef]/60 to-transparent pointer-events-none" />

      {/* Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Text Content matching Reference Design */}
          <div className="lg:col-span-7 space-y-3.5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-[#eaf5ef] border border-[#d2e8db] text-[#2d7a4c] text-[11px] font-bold tracking-wide uppercase">
              <span>{slide.tagline || "NEW COLLECTION 2024"}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight tracking-tight">
              Discover Products <br className="hidden sm:inline" />
              You'll <span className="text-[#2d7a4c] font-normal italic">Love ♡</span>
            </h1>

            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed max-w-lg mx-auto lg:mx-0 line-clamp-2">
              {slide.subtitle || "Explore our latest collection of premium products carefully selected for quality, style and you."}
            </p>
          </div>

          {/* Right Image Feature with Fixed Bounding Box & Aspect Protection */}
          <div className="lg:col-span-5 relative hidden sm:flex items-center justify-center h-[280px] lg:h-[320px] overflow-hidden">
            <div className="relative w-full h-full max-w-sm flex items-center justify-center">
              {/* Arched Backdrop Shape */}
              <div className="w-[220px] h-[240px] lg:w-[260px] lg:h-[280px] rounded-t-full bg-[#e3f0e8] absolute bottom-0 z-0" />

              {/* Floating Green Circle Badge */}
              <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-[#2d7a4c] text-white font-black text-[10px] flex flex-col items-center justify-center text-center shadow-lg absolute top-1 right-2 lg:right-4 z-20 border-2 border-white shrink-0">
                <span className="text-[8px] tracking-wider uppercase font-semibold">UP TO</span>
                <span className="text-xs lg:text-sm font-extrabold leading-none">50%</span>
                <span className="text-[8px] tracking-wider uppercase font-semibold">OFF</span>
              </div>

              {/* Main Product Image */}
              <img
                src={slide.image}
                alt={slide.title}
                loading="eager"
                decoding="async"
                className="w-full h-[220px] lg:h-[260px] object-cover object-center rounded-2xl relative z-10 shadow-md transition-opacity duration-300"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows matching Reference Design */}
      <button
        onClick={handlePrev}
        aria-label="Previous Slide"
        className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 border border-gray-200 text-gray-700 hover:text-[#2d7a4c] hover:bg-white shadow-md transition-all z-20"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={handleNext}
        aria-label="Next Slide"
        className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 border border-gray-200 text-gray-700 hover:text-[#2d7a4c] hover:bg-white shadow-md transition-all z-20"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
        {HERO_SLIDES.map((s, idx) => (
          <button
            key={s.id}
            onClick={() => setCurrentSlide(idx)}
            className={`h-2 rounded-full transition-all ${
              currentSlide === idx ? "w-8 bg-[#2d7a4c]" : "w-2 bg-gray-300 hover:bg-gray-400"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

