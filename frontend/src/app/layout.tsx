import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Providers } from "@/providers/providers";
import { OrganizationSchema, WebSiteSchema } from "@/components/seo/StructuredData";
import { TrackingScripts } from "@/components/analytics/TrackingScripts";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://shoukheen.com.bd";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Shoukheen — Premium Gadgets, Artisan Crafts, Jewelry & Leather Bags",
    template: "%s | Shoukheen Bangladesh",
  },
  description:
    "Shop authentic Bangladeshi traditional crafts, Nakshi Kantha textiles, hand-painted pottery, terracotta, genuine leather bags, and next-gen electronic gadgets with nationwide express delivery.",
  keywords: [
    "Shoukheen",
    "Bangladeshi Crafts",
    "Handmade Pottery",
    "Terracotta",
    "Nakshi Kantha",
    "Leather Bags",
    "Electronic Gadgets",
    "Online Shopping BD",
    "bKash Payment",
    "Express Delivery",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Shoukheen — Premium Gadgets, Artisan Crafts & Leather Bags",
    description:
      "Shop authentic Bangladeshi crafts, Nakshi Kantha textiles, hand-painted pottery, and electronic gadgets with express delivery across Bangladesh.",
    url: baseUrl,
    siteName: "Shoukheen Bangladesh",
    locale: "en_BD",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1200&h=630&q=80",
        width: 1200,
        height: 630,
        alt: "Shoukheen Premium E-Commerce Catalog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shoukheen — Premium Gadgets, Artisan Crafts & Leather Bags",
    description:
      "Shop authentic Bangladeshi crafts, Nakshi Kantha textiles, and electronic gadgets with express delivery across Bangladesh.",
    images: ["https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1200&h=630&q=80"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} font-sans h-full antialiased`}>
      <head>
        <OrganizationSchema />
        <WebSiteSchema />
        <TrackingScripts />
      </head>
      <body className="min-h-full flex flex-col bg-[#f8faf9] text-gray-900 selection:bg-[#2d7a4c] selection:text-white">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
