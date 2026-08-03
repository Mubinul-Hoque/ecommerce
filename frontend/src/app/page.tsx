import { Header } from "@/components/layout/Header";
import { HeroSlider } from "@/components/home/HeroSlider";
import { FeaturedCategories } from "@/components/home/FeaturedCategories";
import { FlashSale } from "@/components/home/FlashSale";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { NewArrivals } from "@/components/home/NewArrivals";
import { BestSellers } from "@/components/home/BestSellers";
import { PromotionalBanner } from "@/components/home/PromotionalBanner";
import { FeaturedBrands } from "@/components/home/FeaturedBrands";
import { CustomerReviews } from "@/components/home/CustomerReviews";
import { BlogPreview } from "@/components/home/BlogPreview";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#f8faf9] text-gray-900 selection:bg-[#2d7a4c] selection:text-white">
      {/* Top Header Navigation */}
      <Header />

      <main className="flex-1">
        {/* Section 1: Hero Banner Slider */}
        <HeroSlider />

        {/* Section 2: Featured Categories */}
        <FeaturedCategories />

        {/* Section 3: Flash Sale Deals (Real-time countdown timer) */}
        <FlashSale />

        {/* Section 4: Featured Products (Category Tab Filters) */}
        <FeaturedProducts />

        {/* Section 5: Promotional Banner (Heritage Season Discounts) */}
        <PromotionalBanner />

        {/* Section 6: New Arrivals */}
        <NewArrivals />

        {/* Section 7: Best Sellers */}
        <BestSellers />

        {/* Section 8: Featured Brands & Guilds */}
        <FeaturedBrands />

        {/* Section 9: Customer Reviews (Verified Buyer Feedback) */}
        <CustomerReviews />

        {/* Section 10: Blog Preview & Buying Guides */}
        <BlogPreview />

        {/* Section 11: Newsletter Subscription */}
        <NewsletterSection />
      </main>

      {/* Section 12: Footer & Social Media Links */}
      <Footer />
    </div>
  );
}
