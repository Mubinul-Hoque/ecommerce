"use client";

// Conversion Event Interface
export interface ConversionEvent {
  eventName: "page_view" | "add_to_cart" | "begin_checkout" | "purchase" | "search";
  params?: Record<string, any>;
}

// Track General Conversion Event
export function trackEvent(eventName: string, params?: Record<string, any>) {
  if (typeof window === "undefined") return;

  // 1. Google Tag Manager / GA4 DataLayer Event
  if ((window as any).dataLayer) {
    (window as any).dataLayer.push({
      event: eventName,
      ...params,
    });
  }

  // 2. Meta (Facebook) Pixel Event
  if ((window as any).fbq) {
    if (eventName === "add_to_cart") {
      (window as any).fbq("track", "AddToCart", params);
    } else if (eventName === "begin_checkout") {
      (window as any).fbq("track", "InitiateCheckout", params);
    } else if (eventName === "purchase") {
      (window as any).fbq("track", "Purchase", params);
    } else {
      (window as any).fbq("trackCustom", eventName, params);
    }
  }

  // 3. TikTok Pixel Event
  if ((window as any).ttq) {
    if (eventName === "add_to_cart") {
      (window as any).ttq.track("AddToCart", params);
    } else if (eventName === "purchase") {
      (window as any).ttq.track("CompletePayment", params);
    }
  }
}

// Helper: Track Add to Cart
export function trackAddToCart(productId: number, productName: string, price: number) {
  trackEvent("add_to_cart", {
    content_ids: [productId],
    content_name: productName,
    value: price / 100,
    currency: "USD",
  });
}

// Helper: Track Purchase Conversion
export function trackPurchase(orderId: string, totalAmount: number, itemsCount: number) {
  trackEvent("purchase", {
    transaction_id: orderId,
    value: totalAmount,
    currency: "USD",
    num_items: itemsCount,
  });
}
