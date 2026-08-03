"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FileCode,
  Layout,
  Info,
  Phone,
  HelpCircle,
  ShieldCheck,
  FileText,
  Truck,
  RotateCcw,
  Save,
  CheckCircle,
  Eye,
} from "lucide-react";

export default function AdminCMSPage() {
  const [activeTab, setActiveTab] = useState<
    "homepage" | "about" | "contact" | "faq" | "privacy" | "terms" | "return" | "shipping"
  >("homepage");

  const [cmsContent, setCmsContent] = useState({
    homepage: {
      heroTitle: "Discover Products You'll Love ♡",
      heroSubtitle: "Hand-painted crafts, pure Nakshi Kantha silk, & next-gen gadgets.",
      badgeText: "UP TO 50% OFF",
    },
    about: {
      story: "Founded with a passion for authenticity, Shoukheen celebrates Bangladeshi craftsmanship.",
      mission: "Connecting local master artisans directly to buyers nationwide with express delivery.",
    },
    contact: {
      address: "Plot 14, Road 11, Block D, Banani, Dhaka-1213",
      phone: "+880 1700-000000",
      email: "support@shoukheen.com.bd",
      hours: "Saturday – Thursday: 9:00 AM – 8:00 PM",
    },
    faq: [
      { q: "How long does shipping take across Bangladesh?", a: "24-48 hrs in Dhaka Metro, 2-3 days outside." },
      { q: "What payment methods do you accept?", a: "COD, bKash, Nagad, SSLCommerz Cards." },
    ],
    privacy: "We collect customer details exclusively to fulfill orders and send delivery updates.",
    terms: "By accessing Shoukheen, you agree to be bound by these terms & conditions.",
    returnPolicy: "We offer a 7-day hassle-free return policy for damaged or defective items.",
    shippingPolicy: "Nationwide express delivery across all 64 districts in Bangladesh.",
  });

  const [toastMessage, setToastMessage] = useState("");

  const handleSaveCMS = (e: React.FormEvent) => {
    e.preventDefault();
    setToastMessage("CMS Content published successfully!");
    setTimeout(() => setToastMessage(""), 3000);
  };

  return (
    <div className="flex-1 overflow-y-auto bg-[#f8faf9]">
      {/* Header Banner */}
      <div className="bg-white border-b border-gray-100 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 mb-1">
            <Link href="/" className="hover:text-[#2d7a4c]">Home</Link>
            <span>/</span>
            <Link href="/admin/dashboard" className="hover:text-[#2d7a4c]">Admin</Link>
            <span>/</span>
            <span className="text-gray-900 font-bold">CMS Page Content Editor</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 flex items-center gap-2">
                <FileCode className="w-7 h-7 text-[#2d7a4c]" /> Store Content Management System (CMS)
              </h1>
              <p className="text-xs text-gray-500 mt-1">
                Edit and publish page content for Homepage, About Us, Contact, FAQ, and legal policy documents.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full space-y-6">
        {toastMessage && (
          <div className="p-3.5 rounded-2xl bg-[#eaf5ef] border border-[#d2e8db] text-[#2d7a4c] text-xs font-bold flex items-center gap-2 shadow-xs">
            <CheckCircle className="w-4 h-4 shrink-0" /> {toastMessage}
          </div>
        )}

        {/* CMS Page Tabs */}
        <div className="flex items-center gap-2 border-b border-gray-200 overflow-x-auto pb-2">
          {[
            { id: "homepage", label: "Homepage Banner", icon: Layout },
            { id: "about", label: "About Us", icon: Info },
            { id: "contact", label: "Contact Info", icon: Phone },
            { id: "faq", label: "FAQ Q&A", icon: HelpCircle },
            { id: "privacy", label: "Privacy Policy", icon: ShieldCheck },
            { id: "terms", label: "Terms & Conditions", icon: FileText },
            { id: "return", label: "Return Policy", icon: RotateCcw },
            { id: "shipping", label: "Shipping Policy", icon: Truck },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold transition-all whitespace-nowrap flex items-center gap-2 ${
                  activeTab === tab.id
                    ? "bg-[#2d7a4c] text-white shadow-xs"
                    : "bg-white text-gray-700 hover:bg-[#eaf5ef] hover:text-[#2d7a4c] border border-gray-200"
                }`}
              >
                <Icon className="w-4 h-4" /> {tab.label}
              </button>
            );
          })}
        </div>

        {/* CMS Form Editor */}
        <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 space-y-6 shadow-xs max-w-3xl">
          <form onSubmit={handleSaveCMS} className="space-y-4 text-xs font-medium">
            {activeTab === "homepage" && (
              <div className="space-y-4">
                <h2 className="text-base font-black text-gray-900 border-b border-gray-100 pb-2">Edit Homepage Content</h2>
                <div>
                  <label className="block text-gray-700 font-bold mb-1">Hero Section Title</label>
                  <input
                    type="text"
                    value={cmsContent.homepage.heroTitle}
                    onChange={(e) => setCmsContent({ ...cmsContent, homepage: { ...cmsContent.homepage, heroTitle: e.target.value } })}
                    className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5 font-bold"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-bold mb-1">Hero Subtitle</label>
                  <input
                    type="text"
                    value={cmsContent.homepage.heroSubtitle}
                    onChange={(e) => setCmsContent({ ...cmsContent, homepage: { ...cmsContent.homepage, heroSubtitle: e.target.value } })}
                    className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5"
                  />
                </div>
              </div>
            )}

            {activeTab === "about" && (
              <div className="space-y-4">
                <h2 className="text-base font-black text-gray-900 border-b border-gray-100 pb-2">Edit About Us Page</h2>
                <div>
                  <label className="block text-gray-700 font-bold mb-1">Brand Heritage Story</label>
                  <textarea
                    rows={4}
                    value={cmsContent.about.story}
                    onChange={(e) => setCmsContent({ ...cmsContent, about: { ...cmsContent.about, story: e.target.value } })}
                    className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl p-3"
                  />
                </div>
              </div>
            )}

            {activeTab === "contact" && (
              <div className="space-y-4">
                <h2 className="text-base font-black text-gray-900 border-b border-gray-100 pb-2">Edit Contact Information</h2>
                <div>
                  <label className="block text-gray-700 font-bold mb-1">Store Address</label>
                  <input
                    type="text"
                    value={cmsContent.contact.address}
                    onChange={(e) => setCmsContent({ ...cmsContent, contact: { ...cmsContent.contact, address: e.target.value } })}
                    className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-bold mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={cmsContent.contact.phone}
                    onChange={(e) => setCmsContent({ ...cmsContent, contact: { ...cmsContent.contact, phone: e.target.value } })}
                    className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5"
                  />
                </div>
              </div>
            )}

            {(activeTab === "privacy" || activeTab === "terms" || activeTab === "return" || activeTab === "shipping") && (
              <div className="space-y-4">
                <h2 className="text-base font-black text-gray-900 border-b border-gray-100 pb-2">Edit Policy Document</h2>
                <textarea
                  rows={8}
                  value={(cmsContent as any)[activeTab === "return" ? "returnPolicy" : activeTab === "shipping" ? "shippingPolicy" : activeTab]}
                  onChange={(e) => setCmsContent({ ...cmsContent, [activeTab === "return" ? "returnPolicy" : activeTab === "shipping" ? "shippingPolicy" : activeTab]: e.target.value })}
                  className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl p-3.5"
                />
              </div>
            )}

            <div className="pt-2 flex justify-between items-center">
              <Link href={`/${activeTab}`} target="_blank" className="text-xs font-bold text-[#2d7a4c] hover:underline flex items-center gap-1">
                <Eye className="w-4 h-4" /> Live Page Preview
              </Link>
              <button
                type="submit"
                className="px-6 py-3 rounded-2xl bg-[#2d7a4c] hover:bg-[#23633d] text-white font-extrabold text-xs shadow-md transition-all flex items-center gap-2"
              >
                <Save className="w-4 h-4" /> Publish Changes
              </button>
            </div>
          </form>
        </div>
      </main>    </div>
  );
}
