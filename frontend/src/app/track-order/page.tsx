"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Truck, CheckCircle2, Clock, MapPin, PackageCheck, ShieldCheck } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function TrackOrderPage() {
  const [orderIdInput, setOrderIdInput] = useState("SHK-582910");
  const [phoneInput, setPhoneInput] = useState("01700000000");
  const [trackedOrder, setTrackedOrder] = useState<any>({
    id: "SHK-582910",
    status: "in-transit", // placed | processing | in-transit | delivered
    date: "May 12, 2026",
    recipient: "Tanvir Hasan",
    address: "House 42, Road 11, Banani, Dhaka",
    courier: "Steadfast / Paperfly Express",
    estimatedDelivery: "Tomorrow by 5:00 PM",
    steps: [
      { label: "Order Placed", date: "May 12, 10:30 AM", completed: true },
      { label: "Processing & Quality Check", date: "May 12, 02:15 PM", completed: true },
      { label: "Handed to Courier (In-Transit)", date: "May 12, 06:45 PM", completed: true },
      { label: "Out for Delivery", date: "Expected Tomorrow", completed: false },
      { label: "Delivered", date: "Expected Tomorrow", completed: false },
    ],
  });

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (orderIdInput.trim()) {
      setTrackedOrder({
        id: orderIdInput.trim().toUpperCase(),
        status: "in-transit",
        date: "May 12, 2026",
        recipient: "Customer",
        address: "Banani, Dhaka",
        courier: "Steadfast Express Courier",
        estimatedDelivery: "Tomorrow by 5:00 PM",
        steps: [
          { label: "Order Placed", date: "Today, 10:30 AM", completed: true },
          { label: "Processing & Quality Check", date: "Today, 02:15 PM", completed: true },
          { label: "Handed to Courier (In-Transit)", date: "Today, 06:45 PM", completed: true },
          { label: "Out for Delivery", date: "Expected Tomorrow", completed: false },
          { label: "Delivered", date: "Expected Tomorrow", completed: false },
        ],
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#f8faf9] flex flex-col text-gray-900">
      <Header />

      {/* Header Banner */}
      <div className="bg-white border-b border-gray-100 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 mb-1">
            <Link href="/" className="hover:text-[#2d7a4c]">Home</Link>
            <span>/</span>
            <span className="text-gray-900 font-bold">Track Order</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 flex items-center gap-2">
            <Truck className="w-7 h-7 text-[#2d7a4c]" /> Real-Time Order Tracking
          </h1>
        </div>
      </div>

      {/* Main Tracking Form & Timeline */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 w-full space-y-8">
        {/* Lookup Box */}
        <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 space-y-4 shadow-xs">
          <h2 className="text-base font-extrabold text-gray-900">Enter Order Reference or Tracking Number</h2>
          <form onSubmit={handleTrackSubmit} className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <input
              type="text"
              required
              placeholder="e.g. SHK-582910"
              value={orderIdInput}
              onChange={(e) => setOrderIdInput(e.target.value)}
              className="sm:col-span-6 bg-[#f4f6f5] border border-gray-200 text-xs font-bold rounded-xl px-4 py-3 text-gray-900 uppercase focus:outline-none focus:border-[#2d7a4c]"
            />
            <input
              type="tel"
              placeholder="Phone Number (Optional)"
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
              className="sm:col-span-4 bg-[#f4f6f5] border border-gray-200 text-xs rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-[#2d7a4c]"
            />
            <button
              type="submit"
              className="sm:col-span-2 py-3 px-4 rounded-xl bg-[#2d7a4c] hover:bg-[#23633d] text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5"
            >
              <Search className="w-4 h-4" /> Track
            </button>
          </form>
        </div>

        {/* Tracking Timeline Details */}
        {trackedOrder && (
          <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 space-y-8 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-4">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-gray-400">Order ID</span>
                <h3 className="text-lg font-black text-gray-900">{trackedOrder.id}</h3>
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-gray-400">Courier Partner</span>
                <p className="text-xs font-bold text-[#2d7a4c]">{trackedOrder.courier}</p>
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-gray-400">Estimated Delivery</span>
                <p className="text-xs font-bold text-gray-900">{trackedOrder.estimatedDelivery}</p>
              </div>
            </div>

            {/* Stepper Timeline */}
            <div className="space-y-6">
              <h3 className="text-xs font-black uppercase tracking-wider text-gray-400">Live Delivery Status</h3>
              <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-200">
                {trackedOrder.steps.map((step: any, idx: number) => (
                  <div key={idx} className="relative flex items-start gap-4">
                    <div
                      className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full flex items-center justify-center text-white text-[10px] font-bold z-10 ${
                        step.completed ? "bg-[#2d7a4c]" : "bg-gray-300"
                      }`}
                    >
                      {step.completed ? "✓" : idx + 1}
                    </div>
                    <div>
                      <h4 className={`text-xs font-bold ${step.completed ? "text-gray-900" : "text-gray-400"}`}>
                        {step.label}
                      </h4>
                      <span className="text-[11px] text-gray-500 font-medium">{step.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
