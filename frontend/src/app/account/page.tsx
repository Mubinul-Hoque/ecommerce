"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  User,
  MapPin,
  Package,
  Heart,
  ShoppingBag,
  Lock,
  LogOut,
  Edit2,
  Plus,
  Trash2,
  CheckCircle,
  Clock,
  Truck,
  ArrowRight,
} from "lucide-react";
import { PRODUCTS } from "@/lib/mockData";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useAuth } from "@/context/AuthContext";

export default function CustomerAccountDashboard() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<
    "profile" | "addresses" | "orders" | "saved-cart" | "password"
  >("profile");

  // Profile Form State
  const [profile, setProfile] = useState({
    name: user?.name || "Guest User",
    email: user?.email || "",
    phone: user?.phone || "",
    avatar: user?.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
  });
  const [profileSaved, setProfileSaved] = useState(false);

  const handleLogout = async () => {
    await logout();
    router.push("/auth/login");
  };

  // Address Book State
  const [addresses, setAddresses] = useState([
    {
      id: 1,
      type: "Home (Default)",
      fullName: "Tanvir Hasan",
      phone: "01700000000",
      street: "House 42, Road 11, Block D, Banani",
      city: "Dhaka",
      postalCode: "1213",
      isDefault: true,
    },
    {
      id: 2,
      type: "Office",
      fullName: "Tanvir Hasan",
      phone: "01800000000",
      street: "Level 8, Gulshan Avenue Tower, Gulshan-2",
      city: "Dhaka",
      postalCode: "1212",
      isDefault: false,
    },
  ]);

  // Order History State
  const orderHistory = [
    {
      id: "SHK-582910",
      date: "May 12, 2026",
      status: "In-Transit",
      statusColor: "bg-blue-50 text-blue-600 border-blue-200",
      total: "$34.50",
      items: [{ name: "Shoukheen SonicPro ANC Wireless Earbuds", qty: 1, price: "$34.50" }],
    },
    {
      id: "SHK-410298",
      date: "April 28, 2026",
      status: "Delivered",
      statusColor: "bg-[#eaf5ef] text-[#2d7a4c] border-[#d2e8db]",
      total: "$68.00",
      items: [{ name: "Shoukheen Executive Genuine Leather Laptop Backpack", qty: 1, price: "$68.00" }],
    },
  ];

  // Password Change Form State
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [passwordSaved, setPasswordSaved] = useState(false);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2500);
  };

  const handlePasswordSave = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordSaved(true);
    setPasswordForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    setTimeout(() => setPasswordSaved(false), 2500);
  };

  // handleLogout is defined above using useAuth

  return (
    <div className="min-h-screen bg-[#f8faf9] flex flex-col text-gray-900">
      <Header />

      {/* Header Banner */}
      <div className="bg-white border-b border-gray-100 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 mb-1">
            <Link href="/" className="hover:text-[#2d7a4c]">Home</Link>
            <span>/</span>
            <span className="text-gray-900 font-bold">My Account</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img src={profile.avatar} alt={profile.name} className="w-12 h-12 rounded-full object-cover border-2 border-[#2d7a4c]" />
              <div>
                <h1 className="text-2xl font-extrabold text-gray-900">{profile.name}</h1>
                <p className="text-xs text-gray-500">{profile.email} • Verified Customer</p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-xl border border-gray-200 bg-white text-gray-700 hover:text-red-600 hover:border-red-200 transition-all text-xs font-bold flex items-center gap-1.5 self-start sm:self-auto"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>
      </div>

      {/* Main Dashboard Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Navigation Sidebar */}
          <aside className="lg:col-span-3 bg-white rounded-3xl border border-gray-100 p-3 shadow-2xs space-y-1">
            {[
              { id: "profile", label: "My Profile", icon: User },
              { id: "addresses", label: "Address Book", icon: MapPin },
              { id: "orders", label: "Order History", icon: Package },
              { id: "saved-cart", label: "Saved Cart Items", icon: ShoppingBag },
              { id: "password", label: "Change Password", icon: Lock },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as any)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-extrabold transition-all ${
                    activeTab === item.id
                      ? "bg-[#2d7a4c] text-white shadow-xs"
                      : "text-gray-700 hover:bg-[#eaf5ef] hover:text-[#2d7a4c]"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </aside>

          {/* Right Tab Content */}
          <div className="lg:col-span-9 space-y-6">
            {/* Tab 1: Profile Information */}
            {activeTab === "profile" && (
              <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 space-y-6 shadow-xs">
                <h2 className="text-lg font-extrabold text-gray-900 border-b border-gray-100 pb-4">
                  Profile Information
                </h2>

                {profileSaved && (
                  <div className="p-3.5 rounded-2xl bg-[#eaf5ef] border border-[#d2e8db] text-[#2d7a4c] text-xs font-bold flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" /> Profile details updated successfully!
                  </div>
                )}

                <form onSubmit={handleProfileSave} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-medium">
                  <div>
                    <label className="block text-gray-700 font-bold mb-1">Full Name</label>
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#2d7a4c]"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-bold mb-1">Email Address</label>
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#2d7a4c]"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-bold mb-1">Phone Number</label>
                    <input
                      type="tel"
                      value={profile.phone}
                      onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                      className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#2d7a4c]"
                    />
                  </div>

                  <div className="sm:col-span-2 pt-2">
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-2xl bg-[#2d7a4c] hover:bg-[#23633d] text-white font-extrabold text-xs shadow-md transition-all"
                    >
                      Save Profile Changes
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Tab 2: Address Book */}
            {activeTab === "addresses" && (
              <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 space-y-6 shadow-xs">
                <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                  <h2 className="text-lg font-extrabold text-gray-900">Saved Address Book</h2>
                  <button className="px-4 py-2 rounded-xl bg-[#2d7a4c] text-white text-xs font-bold flex items-center gap-1 hover:bg-[#23633d] transition-all">
                    <Plus className="w-4 h-4" /> Add New Address
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {addresses.map((addr) => (
                    <div key={addr.id} className="p-5 rounded-2xl border border-gray-200 space-y-3 relative bg-[#f8faf9]">
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#eaf5ef] text-[#2d7a4c] text-[10px] font-extrabold uppercase tracking-wider">
                          {addr.type}
                        </span>
                        <div className="flex items-center gap-2 text-gray-400">
                          <button className="hover:text-gray-900"><Edit2 className="w-4 h-4" /></button>
                          <button className="hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      </div>

                      <div className="text-xs space-y-1 text-gray-700">
                        <p className="font-extrabold text-gray-900">{addr.fullName}</p>
                        <p>{addr.street}</p>
                        <p>{addr.city} - {addr.postalCode}</p>
                        <p className="text-gray-500">Phone: {addr.phone}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 3: Order History */}
            {activeTab === "orders" && (
              <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 space-y-6 shadow-xs">
                <h2 className="text-lg font-extrabold text-gray-900 border-b border-gray-100 pb-4">
                  My Order History
                </h2>

                <div className="space-y-4">
                  {orderHistory.map((ord) => (
                    <div key={ord.id} className="p-5 rounded-2xl border border-gray-100 space-y-4 bg-white shadow-2xs">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-3">
                        <div>
                          <span className="text-[10px] font-bold text-gray-400 uppercase">Order ID</span>
                          <h4 className="text-sm font-black text-gray-900">{ord.id}</h4>
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-gray-400 uppercase">Date</span>
                          <p className="text-xs font-semibold text-gray-700">{ord.date}</p>
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-gray-400 uppercase">Status</span>
                          <div>
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${ord.statusColor}`}>
                              {ord.status}
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] font-bold text-gray-400 uppercase">Total Amount</span>
                          <p className="text-sm font-black text-[#2d7a4c]">{ord.total}</p>
                        </div>
                      </div>

                      <div className="divide-y divide-gray-100">
                        {ord.items.map((it, idx) => (
                          <div key={idx} className="py-2 flex items-center justify-between text-xs">
                            <span className="font-bold text-gray-800">{it.name} (x{it.qty})</span>
                            <span className="font-extrabold text-gray-900">{it.price}</span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-2 flex items-center justify-end gap-3">
                        <Link
                          href="/track-order"
                          className="px-4 py-2 rounded-xl bg-[#eaf5ef] hover:bg-[#2d7a4c] text-[#2d7a4c] hover:text-white font-bold text-xs transition-all flex items-center gap-1"
                        >
                          <Truck className="w-3.5 h-3.5" /> Track Package
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 4: Saved Cart Items */}
            {activeTab === "saved-cart" && (
              <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 space-y-6 shadow-xs">
                <h2 className="text-lg font-extrabold text-gray-900 border-b border-gray-100 pb-4">
                  Saved Cart Items
                </h2>

                <div className="p-4 rounded-2xl bg-[#f8faf9] border border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={PRODUCTS[1].image} alt={PRODUCTS[1].name} className="w-14 h-14 rounded-xl object-cover" />
                    <div>
                      <h4 className="text-xs font-bold text-gray-900">{PRODUCTS[1].name}</h4>
                      <span className="text-xs font-extrabold text-[#2d7a4c]">${(PRODUCTS[1].price / 100).toFixed(2)}</span>
                    </div>
                  </div>
                  <Link
                    href="/cart"
                    className="px-4 py-2 rounded-xl bg-[#2d7a4c] text-white text-xs font-bold hover:bg-[#23633d]"
                  >
                    Move to Active Cart
                  </Link>
                </div>
              </div>
            )}

            {/* Tab 5: Change Password */}
            {activeTab === "password" && (
              <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 space-y-6 shadow-xs">
                <h2 className="text-lg font-extrabold text-gray-900 border-b border-gray-100 pb-4">
                  Change Password
                </h2>

                {passwordSaved && (
                  <div className="p-3.5 rounded-2xl bg-[#eaf5ef] border border-[#d2e8db] text-[#2d7a4c] text-xs font-bold flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" /> Password updated successfully!
                  </div>
                )}

                <form onSubmit={handlePasswordSave} className="space-y-4 text-xs font-medium max-w-md">
                  <div>
                    <label className="block text-gray-700 font-bold mb-1">Current Password *</label>
                    <input
                      type="password"
                      required
                      value={passwordForm.currentPassword}
                      onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                      className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#2d7a4c]"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-bold mb-1">New Password *</label>
                    <input
                      type="password"
                      required
                      value={passwordForm.newPassword}
                      onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                      className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#2d7a4c]"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-bold mb-1">Confirm New Password *</label>
                    <input
                      type="password"
                      required
                      value={passwordForm.confirmPassword}
                      onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                      className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#2d7a4c]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-3 rounded-2xl bg-[#2d7a4c] hover:bg-[#23633d] text-white font-extrabold text-xs shadow-md transition-all"
                  >
                    Update Password
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
