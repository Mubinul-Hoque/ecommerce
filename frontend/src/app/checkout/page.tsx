"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ShieldCheck, Truck, CreditCard, User, Lock,
  CheckCircle, ChevronRight, MapPin, FileText,
  Building, Loader2,
} from "lucide-react";
import { PRODUCTS } from "@/lib/mockData";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

interface DeliveryZone {
  id: number;
  zone_name: string;
  districts: string[];
  charge: number;
  estimated_days: number;
}

// ─── Main Checkout Form ──────────────────────────────────────────────────────
function CheckoutContent() {
  const searchParams  = useSearchParams();
  const { cartItems, clearCart } = useCart();
  const { user }      = useAuth();

  const productSlug = searchParams.get("product");
  const qtyParam    = parseInt(searchParams.get("qty") || "1", 10);

  const directProduct = productSlug ? PRODUCTS.find(p => p.slug === productSlug) : null;
  const orderItems    = directProduct
    ? [{ product: directProduct, quantity: qtyParam }]
    : cartItems.map(i => ({ product: i.product, quantity: i.quantity }));

  // ── Delivery Zones from API ─────────────────────────────────────────────
  const [zones, setZones]           = useState<DeliveryZone[]>([]);
  const [zonesLoading, setZonesLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/delivery-zones`, { headers: { Accept: "application/json" } })
      .then(r => r.json())
      .then(json => { if (json.success) setZones(json.data); })
      .catch(() => {})
      .finally(() => setZonesLoading(false));
  }, []);

  // All districts flattened from zones, sorted
  const allDistricts = zones
    .flatMap(z => z.districts)
    .sort((a, b) => a.localeCompare(b));

  // ── Shipping Address Form ───────────────────────────────────────────────
  const [shippingForm, setShippingForm] = useState({
    fullName:  user?.name  || "",
    email:     user?.email || "",
    phone:     user?.phone || "",
    address:   "",
    district:  "Dhaka",   // district drives the delivery charge
    postalCode: "",
  });

  // ── Compute delivery charge from selected district ─────────────────────
  const selectedZone = zones.find(z =>
    z.districts.map(d => d.toLowerCase()).includes(shippingForm.district.toLowerCase())
  );
  const deliveryCharge   = selectedZone?.charge ?? (zones.length > 0 ? Math.max(...zones.map(z => z.charge)) : 60);
  const estimatedDays    = selectedZone?.estimated_days ?? 2;
  const zoneName         = selectedZone?.zone_name ?? "";

  // ── Billing ─────────────────────────────────────────────────────────────
  const [sameAsShipping, setSameAsShipping] = useState(true);
  const [billingForm, setBillingForm] = useState({ fullName: "", address: "" });

  // ── Payment ─────────────────────────────────────────────────────────────
  const [paymentMethod, setPaymentMethod] = useState<"sslcommerz"|"bkash"|"nagad"|"cod">("bkash");
  const [orderNotes, setOrderNotes]       = useState("");

  // ── Order Success ────────────────────────────────────────────────────────
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId]         = useState("");
  const [transactionId, setTransactionId] = useState("");

  // ── Pricing (in BDT) ────────────────────────────────────────────────────
  // Products prices are in cents in mockData; convert to BDT by treating as paisa (÷100 * 100 = same)
  // or if price is already in BDT, just use directly — use price/100*85 as rough BDT conversion
  const subtotalBDT  = orderItems.reduce((s, i) => s + (i.product.price / 100) * 85 * i.quantity, 0);
  const taxBDT       = subtotalBDT * 0.05;
  const grandTotalBDT = subtotalBDT + deliveryCharge + taxBDT;

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    const genId  = `SHK-${Math.floor(100000 + Math.random() * 900000)}`;
    const genTxn = paymentMethod === "sslcommerz"
      ? `SSL-TXN-${Math.floor(100000 + Math.random() * 900000)}`
      : paymentMethod === "bkash"
      ? `BKASH-TRX-${Math.floor(100000 + Math.random() * 900000)}`
      : paymentMethod === "nagad"
      ? `NAGAD-TRX-${Math.floor(100000 + Math.random() * 900000)}`
      : `COD-PENDING-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderId(genId);
    setTransactionId(genTxn);
    setOrderPlaced(true);
    clearCart();
  };

  // ── Order Confirmed Screen ───────────────────────────────────────────────
  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-[#f8faf9] flex flex-col text-gray-900">
        <Header />
        <main className="max-w-3xl mx-auto px-4 py-14 flex-1 space-y-8">
          <div className="text-center space-y-3">
            <div className="w-20 h-20 rounded-full bg-[#eaf5ef] text-[#2d7a4c] flex items-center justify-center mx-auto shadow-md">
              <CheckCircle className="w-10 h-10" />
            </div>
            <span className="bg-[#eaf5ef] text-[#2d7a4c] text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wider inline-block">
              Order Confirmed ✓
            </span>
            <h1 className="text-3xl font-black text-gray-900">Thank You For Your Order!</h1>
            <p className="text-xs text-gray-500 max-w-lg mx-auto">
              Order <strong className="text-gray-900">{orderId}</strong> placed successfully.
              Confirmation sent to <strong>{shippingForm.email}</strong>.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 space-y-5 shadow-xs max-w-xl mx-auto">
            <div className="flex justify-between border-b border-gray-100 pb-4">
              <div>
                <p className="text-[10px] font-black uppercase tracking-wider text-gray-400">Order Number</p>
                <p className="text-lg font-black text-gray-900">{orderId}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-black uppercase tracking-wider text-gray-400">Transaction</p>
                <p className="text-xs font-mono font-bold text-[#2d7a4c]">{transactionId}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs border-b border-gray-100 pb-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Recipient</p>
                <p className="font-bold text-gray-900">{shippingForm.fullName}</p>
                <p className="text-gray-500">{shippingForm.phone}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Payment</p>
                <p className="font-extrabold text-[#2d7a4c] capitalize">
                  {paymentMethod === "sslcommerz" ? "SSLCommerz" : paymentMethod === "bkash" ? "bKash" : paymentMethod === "nagad" ? "Nagad" : "Cash on Delivery"}
                </p>
              </div>
              <div className="col-span-2">
                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Shipping To</p>
                <p className="text-gray-800">{shippingForm.address}, {shippingForm.district} {shippingForm.postalCode}</p>
              </div>
              <div className="col-span-2">
                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Delivery</p>
                <p className="text-gray-800">{zoneName} — Est. {estimatedDays} day{estimatedDays !== 1 ? "s" : ""}</p>
              </div>
            </div>

            <div className="flex justify-between text-base font-black text-gray-900">
              <span>Grand Total Paid</span>
              <span className="text-xl text-[#2d7a4c]">৳{grandTotalBDT.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => typeof window !== "undefined" && window.print()}
              className="px-6 py-3 rounded-full border border-gray-300 bg-white text-gray-800 font-bold text-xs hover:bg-gray-50"
            >
              Print Invoice
            </button>
            <Link href="/products" className="px-8 py-3 rounded-full bg-[#2d7a4c] text-white font-bold text-xs shadow-md hover:bg-[#23633d]">
              Continue Shopping
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // ── Main Checkout UI ─────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#f8faf9] flex flex-col text-gray-900">
      <Header />

      <div className="bg-white border-b border-gray-100 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 mb-1">
            <Link href="/" className="hover:text-[#2d7a4c]">Home</Link>
            <span>/</span>
            <Link href="/cart" className="hover:text-[#2d7a4c]">Cart</Link>
            <span>/</span>
            <span className="text-gray-900 font-bold">Checkout</span>
          </div>
          <h1 className="text-2xl font-extrabold text-gray-900 flex items-center gap-2">
            <Lock className="w-6 h-6 text-[#2d7a4c]" /> Secure Checkout
          </h1>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column */}
          <div className="lg:col-span-8 space-y-6">

            {/* Customer Info (pre-filled if logged in) */}
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-2xs space-y-4">
              <h2 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
                <User className="w-5 h-5 text-[#2d7a4c]" /> Customer Information
                {user && (
                  <span className="ml-2 bg-[#eaf5ef] text-[#2d7a4c] text-[10px] font-black px-2.5 py-0.5 rounded-full">
                    Logged in as {user.name.split(" ")[0]}
                  </span>
                )}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-medium">
                {[
                  { label: "Full Name *", key: "fullName", type: "text", required: true },
                  { label: "Phone Number *", key: "phone", type: "tel", required: true },
                  { label: "Email Address *", key: "email", type: "email", required: true, span: true },
                ].map(({ label, key, type, required, span }) => (
                  <div key={key} className={span ? "sm:col-span-2" : ""}>
                    <label className="block text-gray-700 font-bold mb-1">{label}</label>
                    <input
                      type={type}
                      required={required}
                      value={(shippingForm as any)[key]}
                      onChange={e => setShippingForm(f => ({ ...f, [key]: e.target.value }))}
                      className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#2d7a4c]"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping Address */}
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-2xs space-y-4">
              <h2 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#2d7a4c]" /> Shipping Address
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-medium">
                <div className="sm:col-span-2">
                  <label className="block text-gray-700 font-bold mb-1">Street Address *</label>
                  <input
                    type="text" required
                    value={shippingForm.address}
                    onChange={e => setShippingForm(f => ({ ...f, address: e.target.value }))}
                    placeholder="House no, Road, Area"
                    className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#2d7a4c]"
                  />
                </div>

                {/* District Dropdown — drives delivery charge */}
                <div>
                  <label className="block text-gray-700 font-bold mb-1">
                    District *
                    {zonesLoading && <span className="ml-1 text-gray-400 font-normal">(loading…)</span>}
                  </label>
                  <select
                    value={shippingForm.district}
                    onChange={e => setShippingForm(f => ({ ...f, district: e.target.value }))}
                    className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 font-bold rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#2d7a4c]"
                    disabled={zonesLoading}
                  >
                    {zonesLoading ? (
                      <option>Loading districts…</option>
                    ) : (
                      allDistricts.map(d => (
                        <option key={d} value={d}>{d}</option>
                      ))
                    )}
                  </select>

                  {/* Show resolved zone + charge */}
                  {!zonesLoading && selectedZone && (
                    <div className="mt-1.5 flex items-center gap-1.5 text-[11px] font-bold text-[#2d7a4c] bg-[#eaf5ef] px-3 py-1.5 rounded-lg">
                      <Truck className="w-3.5 h-3.5 shrink-0" />
                      {selectedZone.zone_name} — Delivery charge: <strong>৳{selectedZone.charge}</strong> &nbsp;· Est. {selectedZone.estimated_days} day{selectedZone.estimated_days !== 1 ? "s" : ""}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-gray-700 font-bold mb-1">Postal Code</label>
                  <input
                    type="text"
                    value={shippingForm.postalCode}
                    onChange={e => setShippingForm(f => ({ ...f, postalCode: e.target.value }))}
                    placeholder="e.g. 1213"
                    className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#2d7a4c]"
                  />
                </div>
              </div>
            </div>

            {/* Billing Address */}
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-2xs space-y-4">
              <h2 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
                <Building className="w-5 h-5 text-[#2d7a4c]" /> Billing Address
              </h2>
              <label className="flex items-center gap-2 text-xs font-bold text-gray-800 cursor-pointer">
                <input type="checkbox" checked={sameAsShipping} onChange={e => setSameAsShipping(e.target.checked)} className="accent-[#2d7a4c] w-4 h-4" />
                Same as Shipping Address
              </label>
              {!sameAsShipping && (
                <div className="space-y-3 pt-2 border-t border-gray-100 text-xs">
                  <div>
                    <label className="block text-gray-700 font-bold mb-1">Billing Name</label>
                    <input type="text" value={billingForm.fullName} onChange={e => setBillingForm(f => ({ ...f, fullName: e.target.value }))} className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#2d7a4c]" />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-bold mb-1">Billing Address</label>
                    <input type="text" value={billingForm.address} onChange={e => setBillingForm(f => ({ ...f, address: e.target.value }))} className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#2d7a4c]" />
                  </div>
                </div>
              )}
            </div>

            {/* Payment Method */}
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-2xs space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-[#2d7a4c]" /> Payment Method
                </h2>
                <span className="text-[11px] font-bold text-gray-400">256-bit SSL Encrypted</span>
              </div>

              <div className="space-y-3">
                {[
                  { id: "bkash",     label: "bKash",          sub: "Pay via bKash wallet with OTP verification",          badge: "bKash App",    color: "border-pink-400 bg-pink-50/20",    badgeColor: "bg-pink-50 text-pink-600" },
                  { id: "nagad",     label: "Nagad",          sub: "Fast mobile payment via Nagad wallet PIN",            badge: "Nagad Wallet", color: "border-orange-400 bg-orange-50/20",badgeColor: "bg-orange-50 text-orange-600" },
                  { id: "sslcommerz",label: "SSLCommerz",     sub: "Credit/Debit Card, Internet Banking (Visa, MC, Amex)",badge: "Card/Bank",    color: "border-[#2d7a4c] bg-[#eaf5ef]/20",badgeColor: "bg-[#eaf5ef] text-[#2d7a4c]" },
                  { id: "cod",       label: "Cash on Delivery",sub: "Pay in cash when your order arrives at your door",   badge: "COD",          color: "border-gray-400 bg-gray-50",       badgeColor: "bg-gray-100 text-gray-600" },
                ].map(({ id, label, sub, badge, color, badgeColor }) => (
                  <label
                    key={id}
                    className={`flex items-start gap-3 p-4 rounded-2xl border-2 cursor-pointer transition-all ${paymentMethod === id ? color + " shadow-xs" : "border-gray-100 hover:border-gray-200"}`}
                  >
                    <input type="radio" name="payment" checked={paymentMethod === id as any} onChange={() => setPaymentMethod(id as any)} className="w-4 h-4 mt-0.5 accent-[#2d7a4c]" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-black text-gray-900">{label}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${badgeColor}`}>{badge}</span>
                      </div>
                      <p className="text-[11px] text-gray-500 mt-0.5">{sub}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Order Notes */}
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-2xs space-y-3">
              <h2 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#2d7a4c]" /> Order Notes
              </h2>
              <textarea
                rows={3}
                placeholder="Special delivery instructions, packaging notes, etc…"
                value={orderNotes}
                onChange={e => setOrderNotes(e.target.value)}
                className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 text-xs rounded-2xl p-3.5 focus:outline-none focus:border-[#2d7a4c]"
              />
            </div>
          </div>

          {/* Right Column — Order Summary */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-3xl border border-gray-100 p-6 space-y-5 shadow-xs sticky top-24">
              <h3 className="text-base font-extrabold text-gray-900 border-b border-gray-100 pb-3">
                Order Summary ({orderItems.length} item{orderItems.length !== 1 ? "s" : ""})
              </h3>

              {/* Items */}
              <div className="divide-y divide-gray-100 max-h-56 overflow-y-auto pr-1">
                {orderItems.map(item => (
                  <div key={item.product.id} className="py-2.5 flex items-center gap-3 text-xs">
                    <img src={item.product.image} alt={item.product.name} className="w-10 h-10 rounded-xl object-cover border border-gray-100 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-gray-900 truncate">{item.product.name}</p>
                      <p className="text-[10px] text-gray-400">Qty: {item.quantity}</p>
                    </div>
                    <span className="font-extrabold text-gray-900 shrink-0">
                      ৳{((item.product.price / 100) * 85 * item.quantity).toFixed(0)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-2 pt-2 border-t border-gray-100 text-xs font-semibold">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-bold text-gray-900">৳{subtotalBDT.toFixed(2)}</span>
                </div>

                {/* Delivery Charge — live from zone selection */}
                <div className="flex justify-between">
                  <span className="text-gray-600 flex items-center gap-1">
                    <Truck className="w-3 h-3" />
                    {zonesLoading ? "Delivery" : (zoneName || "Delivery")}
                  </span>
                  {zonesLoading ? (
                    <span className="text-gray-400 flex items-center gap-1"><Loader2 className="w-3 h-3 animate-spin" /> …</span>
                  ) : (
                    <span className="font-bold text-gray-900">৳{deliveryCharge.toFixed(0)}</span>
                  )}
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Tax (5%)</span>
                  <span className="font-bold text-gray-900">৳{taxBDT.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-sm font-black text-gray-900 pt-3 border-t border-gray-200">
                  <span>Grand Total</span>
                  <span className="text-[#2d7a4c]">৳{grandTotalBDT.toFixed(2)}</span>
                </div>
              </div>

              {/* Place Order Button */}
              <button
                type="submit"
                className="w-full py-4 px-6 rounded-2xl bg-[#143e25] hover:bg-[#0c2a18] text-white font-black text-sm flex items-center justify-center gap-2 transition-all shadow-md"
              >
                Place Order Now <ChevronRight className="w-4 h-4" />
              </button>

              <div className="text-[10px] text-gray-400 font-semibold text-center flex items-center justify-center gap-1">
                <ShieldCheck className="w-4 h-4 text-[#2d7a4c]" /> 256-bit Encrypted Secure Checkout
              </div>
            </div>
          </div>
        </form>
      </main>

      <Footer />
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-[#2d7a4c] animate-spin" />
      </div>
    }>
      <CheckoutContent />
    </Suspense>
  );
}
