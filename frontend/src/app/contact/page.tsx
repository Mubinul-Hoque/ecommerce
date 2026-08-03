"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function ContactUsPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: "", email: "", phone: "", message: "" });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-[#f8faf9] flex flex-col text-gray-900">
      <Header />

      {/* Header Banner */}
      <div className="bg-white border-b border-gray-100 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="px-3.5 py-1 rounded-full bg-[#eaf5ef] text-[#2d7a4c] text-xs font-black uppercase tracking-wider">
            We're Here to Help
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-gray-900">Contact Us</h1>
          <p className="text-xs sm:text-sm text-gray-500 max-w-xl mx-auto">
            Have questions about your order, shipping, or product details? Get in touch with our support team.
          </p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-2xs space-y-6">
              <h2 className="text-xl font-extrabold text-gray-900 border-b border-gray-100 pb-4">
                Store Contact Info
              </h2>

              <div className="space-y-4 text-xs font-medium">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-[#eaf5ef] text-[#2d7a4c] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-gray-900">Headquarters Address</h4>
                    <p className="text-gray-600">Plot 14, Road 11, Block D, Banani, Dhaka-1213, Bangladesh</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-[#eaf5ef] text-[#2d7a4c] shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-gray-900">Phone Support</h4>
                    <p className="text-gray-600">+880 1700-000000 / +880 1800-000000</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-[#eaf5ef] text-[#2d7a4c] shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-gray-900">Customer Care Email</h4>
                    <p className="text-gray-600">support@shoukheen.com.bd</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-[#eaf5ef] text-[#2d7a4c] shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-gray-900">Operating Hours</h4>
                    <p className="text-gray-600">Saturday – Thursday: 9:00 AM – 8:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Message Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-2xs space-y-6">
            <h2 className="text-xl font-extrabold text-gray-900 border-b border-gray-100 pb-4">
              Send Us a Message
            </h2>

            {sent && (
              <div className="p-4 rounded-2xl bg-[#eaf5ef] border border-[#d2e8db] text-[#2d7a4c] text-xs font-bold flex items-center gap-2">
                <CheckCircle className="w-5 h-5 shrink-0" /> Your message has been received! Our support team will reply within 2 hours.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs font-medium">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-bold mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-bold mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">Message *</label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="How can we help you today?"
                  className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl p-3.5"
                />
              </div>

              <button
                type="submit"
                className="px-8 py-3.5 rounded-2xl bg-[#2d7a4c] hover:bg-[#23633d] text-white font-extrabold text-xs shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" /> Send Message
              </button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
