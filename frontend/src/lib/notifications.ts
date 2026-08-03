"use client";

// Notification Dispatch Helper & Template Generator

export interface NotificationPayload {
  type: "order_confirmation" | "shipping_update" | "delivery_confirmation" | "password_reset" | "contact_form" | "low_stock_alert";
  recipientEmail: string;
  data: Record<string, any>;
}

// 1. Generate Order Confirmation Email HTML
export function generateOrderConfirmationEmail(data: {
  orderId: string;
  customerName: string;
  shippingAddress: string;
  totalAmount: string;
  paymentMethod: string;
  items: { name: string; qty: number; price: string }[];
}) {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 16px; padding: 24px; color: #1a202c;">
      <h2 style="color: #2d7a4c; margin-top: 0;">Order Confirmed! #${data.orderId}</h2>
      <p>Hi <strong>${data.customerName}</strong>,</p>
      <p>Thank you for shopping with Shoukheen! We have received your order and are preparing it for shipment.</p>
      
      <div style="background-color: #f8faf9; padding: 16px; border-radius: 12px; margin: 20px 0;">
        <h4 style="margin: 0 0 8px 0; color: #2d7a4c;">Order Delivery Details</h4>
        <p style="margin: 4px 0; font-size: 14px;"><strong>Shipping Address:</strong> ${data.shippingAddress}</p>
        <p style="margin: 4px 0; font-size: 14px;"><strong>Payment Gateway:</strong> ${data.paymentMethod}</p>
        <p style="margin: 4px 0; font-size: 14px;"><strong>Total Amount:</strong> <strong style="color: #2d7a4c;">${data.totalAmount}</strong></p>
      </div>

      <h4 style="margin-bottom: 8px;">Order Items:</h4>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <thead>
          <tr style="background-color: #f1f5f9; text-align: left;">
            <th style="padding: 8px;">Item</th>
            <th style="padding: 8px;">Qty</th>
            <th style="padding: 8px; text-align: right;">Price</th>
          </tr>
        </thead>
        <tbody>
          ${data.items
            .map(
              (item) => `
            <tr style="border-bottom: 1px solid #e2e8f0;">
              <td style="padding: 8px;">${item.name}</td>
              <td style="padding: 8px;">${item.qty}</td>
              <td style="padding: 8px; text-align: right;">${item.price}</td>
            </tr>
          `
            )
            .join("")}
        </tbody>
      </table>
      <p style="margin-top: 24px; font-size: 12px; color: #64748b;">Shoukheen Central Hub • Banani, Dhaka-1213, Bangladesh</p>
    </div>
  `;
}

// 2. Generate Shipping Update Notification
export function generateShippingUpdateEmail(data: {
  orderId: string;
  customerName: string;
  courierName: string;
  trackingNumber: string;
  estimatedDelivery: string;
}) {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 16px; padding: 24px; color: #1a202c;">
      <h2 style="color: #2563eb; margin-top: 0;">Your Package is On Its Way! 🚚</h2>
      <p>Hi <strong>${data.customerName}</strong>,</p>
      <p>Great news! Order <strong>#${data.orderId}</strong> has been handed over to <strong>${data.courierName}</strong>.</p>
      
      <div style="background-color: #eff6ff; padding: 16px; border-radius: 12px; margin: 20px 0;">
        <p style="margin: 4px 0; font-size: 14px;"><strong>Courier Partner:</strong> ${data.courierName}</p>
        <p style="margin: 4px 0; font-size: 14px;"><strong>Waybill / Tracking No:</strong> <strong style="color: #2563eb;">${data.trackingNumber}</strong></p>
        <p style="margin: 4px 0; font-size: 14px;"><strong>Estimated Delivery:</strong> ${data.estimatedDelivery}</p>
      </div>
    </div>
  `;
}

// 3. Generate Delivery Confirmation Email
export function generateDeliveryConfirmationEmail(data: {
  orderId: string;
  customerName: string;
}) {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 16px; padding: 24px; color: #1a202c;">
      <h2 style="color: #2d7a4c; margin-top: 0;">Package Delivered! 🎉</h2>
      <p>Hi <strong>${data.customerName}</strong>,</p>
      <p>Your package for Order <strong>#${data.orderId}</strong> has been successfully delivered to your doorstep.</p>
      <p>We hope you love your products! Please take a moment to leave a customer review.</p>
    </div>
  `;
}

// 4. Generate Password Reset Email
export function generatePasswordResetEmail(data: { resetLink: string }) {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 16px; padding: 24px; color: #1a202c;">
      <h2 style="color: #2d7a4c; margin-top: 0;">Password Reset Request</h2>
      <p>Click the link below to securely reset your Shoukheen account password:</p>
      <p><a href="${data.resetLink}" style="display: inline-block; background-color: #2d7a4c; color: #ffffff; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: bold;">Reset Password Now</a></p>
      <p style="font-size: 12px; color: #64748b;">If you did not request this, please ignore this email.</p>
    </div>
  `;
}

// 5. Generate Contact Form Admin Notification
export function generateContactFormEmail(data: {
  senderName: string;
  senderEmail: string;
  phone: string;
  message: string;
}) {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 16px; padding: 24px; color: #1a202c;">
      <h2 style="color: #2d7a4c; margin-top: 0;">New Contact Inquiry Received</h2>
      <p><strong>From:</strong> ${data.senderName} (${data.senderEmail})</p>
      <p><strong>Phone:</strong> ${data.phone}</p>
      <p><strong>Message:</strong></p>
      <blockquote style="background-color: #f8faf9; border-left: 4px solid #2d7a4c; padding: 12px; margin: 0;">${data.message}</blockquote>
    </div>
  `;
}

// 6. Generate Low Stock Alert Warehouse Notification
export function generateLowStockAlertEmail(data: {
  productName: string;
  sku: string;
  remainingStock: number;
}) {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 16px; padding: 24px; color: #1a202c;">
      <h2 style="color: #d97706; margin-top: 0;">⚠️ Low Stock Warehouse Alert</h2>
      <p>Inventory level for <strong>${data.productName}</strong> (${data.sku}) has dropped below threshold!</p>
      <p style="font-size: 18px; font-weight: bold; color: #d97706;">Current Stock Remaining: ${data.remainingStock} units</p>
      <p>Please initiate supplier purchase order restock immediately.</p>
    </div>
  `;
}

// Unified Dispatch Function
export function dispatchNotification(payload: NotificationPayload) {
  if (typeof window !== "undefined") {
    console.log(`[Notification Service] Dispatching ${payload.type} to ${payload.recipientEmail}`, payload.data);
  }
}
