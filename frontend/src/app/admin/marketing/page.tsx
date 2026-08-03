"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Megaphone,
  Tag,
  Zap,
  Mail,
  Image as ImageIcon,
  MessageSquare,
  Plus,
  Trash2,
  Edit2,
  CheckCircle,
  Clock,
  Sparkles,
  Search,
  X,
  Eye,
} from "lucide-react";

export default function AdminMarketingPage() {
  const [activeTab, setActiveTab] = useState<"coupons" | "campaigns" | "flash-sales" | "newsletter" | "banners" | "popups">("coupons");

  // Coupons State
  const [coupons, setCoupons] = useState([
    { id: 1, code: "SHOUKHEEN10", discount: "10% OFF", usage: "142 uses", expires: "June 30, 2026", status: "Active" },
    { id: 2, code: "SAVE20", discount: "20% OFF", usage: "89 uses", expires: "July 15, 2026", status: "Active" },
    { id: 3, code: "FREESHIP", discount: "Free Shipping", usage: "310 uses", expires: "Dec 31, 2026", status: "Active" },
  ]);

  // Campaigns State
  const [campaigns, setCampaigns] = useState([
    { id: 1, title: "Summer Handcrafted Festival", discount: "Up to 40% OFF", duration: "May 01 - May 31, 2026", status: "Active" },
    { id: 2, title: "Eid Special Crafts Extravaganza", discount: "Flat 25% OFF", duration: "June 01 - June 20, 2026", status: "Scheduled" },
  ]);

  // Flash Sales State
  const [flashSale, setFlashSale] = useState({
    title: "Midnight Flash Sale ⚡",
    discount: "50% OFF",
    timeLeft: "08 Hours 42 Mins",
    active: true,
  });

  // Newsletter Subscribers State
  const [subscribers, setSubscribers] = useState([
    { id: 1, email: "tanvir.hasan@example.com", date: "May 10, 2026", status: "Subscribed" },
    { id: 2, email: "nusrat.jahan@example.com", date: "May 08, 2026", status: "Subscribed" },
    { id: 3, email: "mahmudur@example.com", date: "May 05, 2026", status: "Subscribed" },
  ]);

  // Banners State
  const [banners, setBanners] = useState([
    { id: 1, title: "Discover Authentic Bangladeshi Crafts", subtitle: "Up to 50% OFF Hand-Painted Pottery & Silk", position: "Hero Top", active: true },
    { id: 2, title: "Next-Gen Electronic Gadgets", subtitle: "Official Warranty & Express Delivery", position: "Mid Page Banner", active: true },
  ]);

  // Popups State
  const [popups, setPopups] = useState([
    { id: 1, title: "Get 10% OFF Your First Order!", code: "WELCOME10", trigger: "On 5-Sec Delay", active: true },
  ]);

  const [toastMessage, setToastMessage] = useState("");

  const showNotification = (msg: string) => {
    setToastMessage(msg);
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
            <span className="text-gray-900 font-bold">Marketing Suite</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 flex items-center gap-2">
                <Megaphone className="w-7 h-7 text-[#2d7a4c]" /> Marketing & Promotions Suite
              </h1>
              <p className="text-xs text-gray-500 mt-1">
                Manage promo coupons, discount sales, flash countdowns, email newsletters, banners, and popups.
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

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 border-b border-gray-200 overflow-x-auto pb-2">
          {[
            { id: "coupons", label: `Coupons (${coupons.length})`, icon: Tag },
            { id: "campaigns", label: `Campaigns (${campaigns.length})`, icon: Sparkles },
            { id: "flash-sales", label: "Flash Sales ⚡", icon: Zap },
            { id: "newsletter", label: `Subscribers (${subscribers.length})`, icon: Mail },
            { id: "banners", label: `Banners (${banners.length})`, icon: ImageIcon },
            { id: "popups", label: `Popups (${popups.length})`, icon: MessageSquare },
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

        {/* Tab 1: Coupon Management */}
        {activeTab === "coupons" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-base font-extrabold text-gray-900">Active Promo Coupons</h2>
              <button
                onClick={() => {
                  setCoupons([
                    ...coupons,
                    { id: Date.now(), code: "EIDSPECIAL", discount: "15% OFF", usage: "0 uses", expires: "June 25, 2026", status: "Active" },
                  ]);
                  showNotification('Coupon "EIDSPECIAL" created!');
                }}
                className="px-4 py-2 rounded-xl bg-[#2d7a4c] text-white text-xs font-bold flex items-center gap-1 hover:bg-[#23633d]"
              >
                <Plus className="w-4 h-4" /> Create Coupon
              </button>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 shadow-xs overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#f8faf9] text-gray-400 font-black uppercase text-[10px] border-b border-gray-100">
                  <tr>
                    <th className="p-4">Coupon Code</th>
                    <th className="p-4">Discount Value</th>
                    <th className="p-4">Total Usage</th>
                    <th className="p-4">Expiration Date</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 font-medium">
                  {coupons.map((c) => (
                    <tr key={c.id}>
                      <td className="p-4 font-mono font-black text-[#2d7a4c] text-sm">{c.code}</td>
                      <td className="p-4 font-extrabold text-gray-900">{c.discount}</td>
                      <td className="p-4 text-gray-600">{c.usage}</td>
                      <td className="p-4 text-gray-500">{c.expires}</td>
                      <td className="p-4">
                        <span className="px-2 py-0.5 rounded-full bg-[#eaf5ef] text-[#2d7a4c] text-[10px] font-bold">
                          {c.status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => {
                            setCoupons(coupons.filter((cp) => cp.id !== c.id));
                            showNotification(`Coupon ${c.code} deleted.`);
                          }}
                          className="p-1.5 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Discount Campaigns */}
        {activeTab === "campaigns" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-base font-extrabold text-gray-900">Promotional Sales Campaigns</h2>
              <button
                onClick={() => {
                  setCampaigns([
                    ...campaigns,
                    { id: Date.now(), title: "Winter Craft Sale", discount: "30% OFF", duration: "Nov 01 - Dec 01, 2026", status: "Draft" },
                  ]);
                  showNotification("New campaign draft created.");
                }}
                className="px-4 py-2 rounded-xl bg-[#2d7a4c] text-white text-xs font-bold flex items-center gap-1 hover:bg-[#23633d]"
              >
                <Plus className="w-4 h-4" /> New Campaign
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {campaigns.map((camp) => (
                <div key={camp.id} className="p-5 rounded-3xl bg-white border border-gray-100 space-y-2 shadow-2xs">
                  <div className="flex justify-between items-center">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#eaf5ef] text-[#2d7a4c] text-[10px] font-extrabold uppercase">
                      {camp.status}
                    </span>
                    <span className="text-xs font-black text-rose-500">{camp.discount}</span>
                  </div>
                  <h3 className="text-sm font-black text-gray-900">{camp.title}</h3>
                  <p className="text-xs text-gray-400 font-medium">Duration: {camp.duration}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Flash Sales */}
        {activeTab === "flash-sales" && (
          <div className="bg-white rounded-3xl border border-gray-100 p-6 space-y-4 shadow-xs max-w-xl">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h2 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-500" /> Flash Sale Countdown Manager
              </h2>
              <label className="flex items-center gap-2 text-xs font-bold text-[#2d7a4c] cursor-pointer">
                <input
                  type="checkbox"
                  checked={flashSale.active}
                  onChange={(e) => setFlashSale({ ...flashSale, active: e.target.checked })}
                  className="accent-[#2d7a4c] rounded w-4 h-4"
                />
                <span>Flash Sale Active</span>
              </label>
            </div>

            <div className="space-y-3 text-xs font-medium">
              <div>
                <label className="block text-gray-700 font-bold mb-1">Flash Sale Banner Title</label>
                <input
                  type="text"
                  value={flashSale.title}
                  onChange={(e) => setFlashSale({ ...flashSale, title: e.target.value })}
                  className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5 font-bold"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">Countdown Time Left</label>
                <input
                  type="text"
                  value={flashSale.timeLeft}
                  onChange={(e) => setFlashSale({ ...flashSale, timeLeft: e.target.value })}
                  className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5 font-mono"
                />
              </div>

              <button
                onClick={() => showNotification("Flash Sale configuration saved!")}
                className="px-6 py-2.5 rounded-full bg-[#2d7a4c] text-white font-extrabold text-xs hover:bg-[#23633d]"
              >
                Save Flash Sale Settings
              </button>
            </div>
          </div>
        )}

        {/* Tab 4: Newsletter Subscribers */}
        {activeTab === "newsletter" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-base font-extrabold text-gray-900">Email Subscribers</h2>
              <button
                onClick={() => showNotification("Newsletter broadcast queued to all subscribers!")}
                className="px-4 py-2 rounded-xl bg-[#2d7a4c] text-white text-xs font-bold flex items-center gap-1 hover:bg-[#23633d]"
              >
                <Mail className="w-4 h-4" /> Send Email Broadcast
              </button>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 shadow-xs overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#f8faf9] text-gray-400 font-black uppercase text-[10px] border-b border-gray-100">
                  <tr>
                    <th className="p-4">Email Address</th>
                    <th className="p-4">Subscribed Date</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 font-medium">
                  {subscribers.map((s) => (
                    <tr key={s.id}>
                      <td className="p-4 font-bold text-gray-900">{s.email}</td>
                      <td className="p-4 text-gray-500">{s.date}</td>
                      <td className="p-4">
                        <span className="px-2 py-0.5 rounded-full bg-[#eaf5ef] text-[#2d7a4c] text-[10px] font-bold">
                          {s.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 5: Banners */}
        {activeTab === "banners" && (
          <div className="space-y-4">
            <h2 className="text-base font-extrabold text-gray-900">Homepage Banners</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {banners.map((b) => (
                <div key={b.id} className="p-5 rounded-3xl bg-white border border-gray-100 space-y-2 shadow-2xs">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black uppercase text-[#2d7a4c] bg-[#eaf5ef] px-2.5 py-0.5 rounded-full">
                      {b.position}
                    </span>
                    <span className="text-xs font-bold text-gray-400">Active</span>
                  </div>
                  <h3 className="text-sm font-black text-gray-900">{b.title}</h3>
                  <p className="text-xs text-gray-500">{b.subtitle}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 6: Popups */}
        {activeTab === "popups" && (
          <div className="space-y-4">
            <h2 className="text-base font-extrabold text-gray-900">Promotional Modal Popups</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {popups.map((pop) => (
                <div key={pop.id} className="p-5 rounded-3xl bg-white border border-gray-100 space-y-2 shadow-2xs">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black uppercase text-purple-600 bg-purple-50 px-2.5 py-0.5 rounded-full">
                      {pop.trigger}
                    </span>
                    <span className="text-xs font-mono font-bold text-[#2d7a4c]">Code: {pop.code}</span>
                  </div>
                  <h3 className="text-sm font-black text-gray-900">{pop.title}</h3>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>    </div>
  );
}
