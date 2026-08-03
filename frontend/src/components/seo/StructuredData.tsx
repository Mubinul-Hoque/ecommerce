"use client";

import { Product } from "@/lib/mockData";

export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Shoukheen",
    url: "https://shoukheen.com.bd",
    logo: "https://shoukheen.com.bd/logo.png",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+880-1700-000000",
      contactType: "Customer Support",
      areaServed: "BD",
      availableLanguage: ["en", "bn"],
    },
    sameAs: [
      "https://facebook.com/shoukheenbd",
      "https://instagram.com/shoukheenbd",
      "https://twitter.com/shoukheenbd",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function WebSiteSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Shoukheen Bangladesh",
    url: "https://shoukheen.com.bd",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://shoukheen.com.bd/products?search={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ProductSchema({ product }: { product: Product }) {
  const schema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: product.name,
    image: [product.image, ...(product.images || [])],
    description: product.shortDesc,
    sku: product.sku || `SKU-SHK-${product.id}`,
    brand: {
      "@type": "Brand",
      name: product.brand || "Shoukheen",
    },
    offers: {
      "@type": "Offer",
      url: `https://shoukheen.com.bd/products/${product.slug}`,
      priceCurrency: "USD",
      price: (product.price / 100).toFixed(2),
      availability: product.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      seller: {
        "@type": "Organization",
        name: "Shoukheen",
      },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function BreadcrumbSchema({ items }: { items: { name: string; url: string }[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
