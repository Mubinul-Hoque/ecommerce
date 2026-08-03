export interface Product {
  id: number;
  slug: string;
  name: string;
  category: string;
  subcategory?: string;
  price: number;
  originalPrice?: number;
  discountPercentage?: number;
  rating: number;
  reviewCount: number;
  image: string;
  images?: string[];
  isNew?: boolean;
  isBestSeller?: boolean;
  isFlashSale?: boolean;
  stockSold?: number;
  totalStock?: number;
  brand?: string;
  color?: string;
  size?: string;
  inStock?: boolean;
  shortDesc: string;
  fullDesc?: string;
  sku?: string;
  specifications?: Record<string, string>;
  features?: string[];
}

export interface Category {
  id: number;
  slug: string;
  name: string;
  itemCount: number;
  iconName: string;
  image: string;
  gradient: string;
  subcategories?: string[];
}

export interface Brand {
  id: number;
  name: string;
  slug: string;
  logoText: string;
  category: string;
  image?: string;
  logo?: string;
  itemCount?: number;
}

export interface Review {
  id: number;
  author: string;
  location: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
  productName: string;
}

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
}

export interface HeroSlide {
  id: number;
  title: string;
  subtitle: string;
  tagline: string;
  ctaText: string;
  ctaLink: string;
  bgGradient: string;
  badge: string;
  image: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    tagline: "🔥 Bengall New Year Exclusive",
    title: "Handcrafted Heritage & Premium Lifestyle",
    subtitle: "Authentic handmade brass crafts, artisan jewelry, and natural leather goods crafted by master artisans across Bangladesh.",
    ctaText: "Shop Artisan Collection",
    ctaLink: "/products?category=crafts",
    bgGradient: "from-amber-950/80 via-slate-950 to-slate-950",
    badge: "Up to 40% OFF",
    image: "https://images.unsplash.com/photo-1590736704728-f4730bb30770?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 2,
    tagline: "⚡ Next-Gen Tech Accessories",
    title: "Innovative Electronic Gadgets & Wearables",
    subtitle: "Upgrade your productivity with noise-canceling earbuds, smartwatch flagships, ergonomic wireless hubs, and high-speed chargers.",
    ctaText: "Explore Tech Catalog",
    ctaLink: "/products?category=electronics",
    bgGradient: "from-blue-950/80 via-slate-950 to-slate-950",
    badge: "Official Warranty",
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 3,
    tagline: "💼 Executive Craftsmanship",
    title: "Genuine Leather Bags & Travel Gear",
    subtitle: "Premium full-grain leather backpacks, messenger bags, and travel duffels designed for durability, style, and daily elegance.",
    ctaText: "Discover Bags",
    ctaLink: "/products?category=bags",
    bgGradient: "from-amber-900/60 via-slate-950 to-slate-950",
    badge: "Free Delivery Over ৳2500",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=80",
  },
];

export const CATEGORIES: Category[] = [
  {
    id: 1,
    slug: "electronics",
    name: "Electronic Gadgets",
    itemCount: 148,
    iconName: "Smartphone",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80",
    gradient: "from-blue-500/20 to-indigo-500/10",
    subcategories: ["Wireless Audio", "Smartwatches", "Chargers & Hubs", "Powerbanks"],
  },
  {
    id: 2,
    slug: "crafts",
    name: "Arts & Crafts",
    itemCount: 230,
    iconName: "Sparkles",
    image: "https://images.unsplash.com/photo-1590736704728-f4730bb30770?auto=format&fit=crop&w=500&q=80",
    gradient: "from-amber-500/20 to-orange-500/10",
    subcategories: ["Silk Textiles", "Pottery & Terracotta", "Folk Sculptures", "Wooden Art"],
  },
  {
    id: 3,
    slug: "jewelry",
    name: "Handmade Jewelry",
    itemCount: 95,
    iconName: "Gem",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=500&q=80",
    gradient: "from-pink-500/20 to-rose-500/10",
    subcategories: ["Chokers & Necklaces", "Earrings", "Bracelets", "Rings"],
  },
  {
    id: 4,
    slug: "bags",
    name: "Bags & Accessories",
    itemCount: 112,
    iconName: "ShoppingBag",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=500&q=80",
    gradient: "from-emerald-500/20 to-teal-500/10",
    subcategories: ["Laptop Backpacks", "Travel Duffels", "Wallets & Pouches", "Messenger Bags"],
  },
  {
    id: 5,
    slug: "decor",
    name: "Home Decoration",
    itemCount: 84,
    iconName: "Home",
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=500&q=80",
    gradient: "from-purple-500/20 to-violet-500/10",
    subcategories: ["Lamps & Lighting", "Wall Hangings", "Brass Ornaments", "Vases"],
  },
  {
    id: 6,
    slug: "gifts",
    name: "Gifts & Souvenirs",
    itemCount: 67,
    iconName: "Gift",
    image: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=500&q=80",
    gradient: "from-amber-500/20 to-yellow-500/10",
    subcategories: ["Gift Boxes", "Souvenir Sets", "Custom Keepsakes"],
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 101,
    slug: "sonic-pro-wireless-earbuds",
    name: "Shoukheen SonicPro ANC Wireless Earbuds",
    category: "electronics",
    subcategory: "Wireless Audio",
    price: 3450,
    originalPrice: 4950,
    discountPercentage: 30,
    rating: 4.8,
    reviewCount: 142,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80",
    isNew: true,
    isBestSeller: true,
    isFlashSale: true,
    stockSold: 28,
    totalStock: 35,
    brand: "Shoukheen Tech",
    color: "Black",
    size: "Standard",
    inStock: true,
    shortDesc: "Active Noise Cancellation, 36h playback battery, Bluetooth 5.3 with dual pairing.",
  },
  {
    id: 102,
    slug: "traditional-nakshi-kantha-duvet",
    name: "Handcrafted Nakshi Kantha Premium Silk Duvet",
    category: "crafts",
    subcategory: "Silk Textiles",
    price: 5200,
    originalPrice: 6500,
    discountPercentage: 20,
    rating: 4.9,
    reviewCount: 98,
    image: "https://images.unsplash.com/photo-1606744888344-493238951221?auto=format&fit=crop&w=600&q=80",
    isNew: true,
    isBestSeller: true,
    brand: "Artisan BD",
    color: "Gold",
    size: "L",
    inStock: true,
    shortDesc: "100% pure silk base with intricate hand-embroidered floral Bengal motifs.",
  },
  {
    id: 103,
    slug: "executive-full-grain-leather-backpack",
    name: "Shoukheen Executive Genuine Leather Laptop Backpack",
    category: "bags",
    subcategory: "Laptop Backpacks",
    price: 6800,
    originalPrice: 8500,
    discountPercentage: 20,
    rating: 4.7,
    reviewCount: 76,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
    isBestSeller: true,
    isFlashSale: true,
    stockSold: 19,
    totalStock: 25,
    brand: "Tannery Crafts",
    color: "Brown",
    size: "L",
    inStock: true,
    shortDesc: "Fits up to 16-inch laptops, water-resistant full grain leather with padded straps.",
  },
  {
    id: 104,
    slug: "brass-carved-vintage-table-lamp",
    name: "Bespoke Antique Brass Carved Table Lamp",
    category: "decor",
    subcategory: "Lamps & Lighting",
    price: 4200,
    originalPrice: 5600,
    discountPercentage: 25,
    rating: 4.9,
    reviewCount: 54,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80",
    isNew: true,
    brand: "Sonargaon Brass",
    color: "Gold",
    size: "Standard",
    inStock: true,
    shortDesc: "Solid brass base hand-engraved by Sonargaon artisans with warm ambient LED bulb.",
  },
  {
    id: 105,
    slug: "smart-health-fit-watch-ultra",
    name: "Shoukheen FitWatch Ultra AMOLED Display",
    category: "electronics",
    subcategory: "Smartwatches",
    price: 4890,
    originalPrice: 6200,
    discountPercentage: 21,
    rating: 4.6,
    reviewCount: 110,
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=600&q=80",
    isBestSeller: true,
    brand: "Shoukheen Tech",
    color: "Black",
    size: "M",
    inStock: true,
    shortDesc: "1.96\" HD AMOLED screen, Bluetooth calling, heart rate & SpO2 continuous monitor.",
  },
  {
    id: 106,
    slug: "terracotta-hand-painted-tea-set",
    name: "Hand-Painted Clay Terracotta Royal Tea Set (12-Piece)",
    category: "crafts",
    subcategory: "Pottery & Terracotta",
    price: 2950,
    originalPrice: 3800,
    discountPercentage: 22,
    rating: 4.8,
    reviewCount: 88,
    image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=600&q=80",
    isNew: true,
    isFlashSale: true,
    stockSold: 12,
    totalStock: 15,
    brand: "Artisan BD",
    color: "Brown",
    size: "Standard",
    inStock: true,
    shortDesc: "Eco-friendly eco-pottery tea set decorated with traditional rickshaw art paint.",
  },
  {
    id: 107,
    slug: "hand-beaded-kundan-necklace-set",
    name: "Royal Heritage Kundan & Pearl Choker Necklace Set",
    category: "jewelry",
    subcategory: "Chokers & Necklaces",
    price: 3600,
    originalPrice: 4800,
    discountPercentage: 25,
    rating: 5.0,
    reviewCount: 62,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80",
    isBestSeller: true,
    brand: "Artisan BD",
    color: "White",
    size: "M",
    inStock: true,
    shortDesc: "Gold-plated brass alloy studded with semi-precious emerald stones and freshwater pearls.",
  },
  {
    id: 108,
    slug: "travel-duffel-leather-canvas",
    name: "Weekender Waxed Canvas & Genuine Leather Duffel Bag",
    category: "bags",
    subcategory: "Travel Duffels",
    price: 5400,
    originalPrice: 7200,
    discountPercentage: 25,
    rating: 4.8,
    reviewCount: 45,
    image: "https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&w=600&q=80",
    isNew: true,
    brand: "Tannery Crafts",
    color: "Green",
    size: "XL",
    inStock: true,
    shortDesc: "Heavy-duty waterproof waxed canvas reinforced with thick top-grain leather straps.",
  },
  {
    id: 109,
    slug: "sony-[#]-headphone",
    name: "SONY WH-1000XM5 Wireless Headphones",
    category: "electronics",
    subcategory: "Wireless Audio",
    price: 32000,
    originalPrice: 36000,
    discountPercentage: 11,
    rating: 4.9,
    reviewCount: 230,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
    isBestSeller: true,
    brand: "SONY",
    color: "Silver",
    size: "Standard",
    inStock: true,
    shortDesc: "Industry-leading noise canceling headphones with Auto NC Optimizer.",
  },
  {
    id: 110,
    slug: "samsung-galaxy-watch",
    name: "SAMSUNG Galaxy Watch 6 Classic",
    category: "electronics",
    subcategory: "Smartwatches",
    price: 26500,
    originalPrice: 29900,
    discountPercentage: 11,
    rating: 4.7,
    reviewCount: 180,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
    isNew: true,
    brand: "SAMSUNG",
    color: "Black",
    size: "L",
    inStock: true,
    shortDesc: "Rotating bezel, advanced sleep coaching, stainless steel casing.",
  },
  {
    id: 111,
    slug: "nike-air-sports-bag",
    name: "NIKE Utility Power Training Duffel Bag",
    category: "bags",
    subcategory: "Travel Duffels",
    price: 4500,
    originalPrice: 5500,
    discountPercentage: 18,
    rating: 4.8,
    reviewCount: 95,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
    brand: "NIKE",
    color: "Black",
    size: "M",
    inStock: true,
    shortDesc: "Durable canvas construction keeps gear secure during workout commutes.",
  },
];

export const BRANDS: Brand[] = [
  { id: 1, name: "Shoukheen Tech", slug: "shoukheen-tech", logoText: "SHOUKHEEN TECH", category: "Electronics" },
  { id: 2, name: "Artisan BD", slug: "artisan-bd", logoText: "ARTISAN BD", category: "Handicrafts" },
  { id: 3, name: "Tannery Crafts", slug: "tannery-crafts", logoText: "TANNERY CRAFTS", category: "Leather Bags" },
  { id: 4, name: "Haylou BD", slug: "haylou-bd", logoText: "HAYLOU", category: "Smart Wearables" },
  { id: 5, name: "Baseus Authentic", slug: "baseus", logoText: "BASEUS", category: "Gadget Accessories" },
  { id: 6, name: "Sonargaon Brass", slug: "sonargaon-brass", logoText: "SONARGAON BRASS", category: "Home Decor" },
  { id: 7, name: "SONY", slug: "sony", logoText: "SONY", category: "Electronics" },
  { id: 8, name: "SAMSUNG", slug: "samsung", logoText: "SAMSUNG", category: "Electronics" },
  { id: 9, name: "NIKE", slug: "nike", logoText: "NIKE", category: "Sports & Bags" },
  { id: 10, name: "ADIDAS", slug: "adidas", logoText: "ADIDAS", category: "Apparel" },
  { id: 11, name: "PHILIPS", slug: "philips", logoText: "PHILIPS", category: "Home Tech" },
  { id: 12, name: "boAt", slug: "boat", logoText: "boAt", category: "Audio" },
];


export const REVIEWS: Review[] = [
  {
    id: 1,
    author: "Tanvir Hasan",
    location: "Gulshan, Dhaka",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
    rating: 5,
    date: "Yesterday",
    comment: "Ordered the SonicPro Earbuds and received them within 24 hours in Dhaka! Amazing active noise cancellation and super deep bass. Shoukheen delivery service is top notch!",
    verified: true,
    productName: "Shoukheen SonicPro ANC Wireless Earbuds",
  },
  {
    id: 2,
    author: "Nusrat Jahan",
    location: "GEC Circle, Chittagong",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    rating: 5,
    date: "3 days ago",
    comment: "The Nakshi Kantha Silk Duvet exceeded all my expectations. The stitching quality is pure art. Wonderful gift packaging too! Highly recommended.",
    verified: true,
    productName: "Handcrafted Nakshi Kantha Premium Silk Duvet",
  },
  {
    id: 3,
    author: "Mahmudur Rahman",
    location: "Zindabazar, Sylhet",
    avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80",
    rating: 5,
    date: "1 week ago",
    comment: "Bought the leather laptop backpack for daily office commute. Authentic leather smell, high quality zippers, and spacious compartments. Paid via bKash easily.",
    verified: true,
    productName: "Shoukheen Executive Genuine Leather Laptop Backpack",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    slug: "top-5-wireless-earbuds-bangladesh-2026",
    title: "Top 5 ANC Wireless Earbuds Under ৳5,000 in Bangladesh (2026 Guide)",
    excerpt: "Looking for crystal-clear calls and active noise cancellation on a budget? Here is our comprehensive comparison of the best wireless earbuds available right now.",
    category: "Gadgets Guide",
    date: "May 12, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    slug: "preserving-heritage-traditional-nakshi-kantha-crafts",
    title: "Preserving Bengal Heritage: The Secret Artistry Behind Nakshi Kantha",
    excerpt: "Discover how village women artisans in Rajshahi and Jessore are keeping centuries-old Bangladeshi folk embroidery alive through modern ethical ecommerce.",
    category: "Artisan Stories",
    date: "April 28, 2026",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1606744888344-493238951221?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    slug: "how-to-care-for-genuine-leather-bags",
    title: "5 Essential Tips to Maintain & Restore Full-Grain Leather Bags",
    excerpt: "Prolong the life and rich patina of your executive leather backpacks with these simple conditioning, cleaning, and weatherproofing techniques.",
    category: "Leather Care",
    date: "April 15, 2026",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
  },
];
