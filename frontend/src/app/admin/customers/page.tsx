"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Users,
  Search,
  Mail,
  Phone,
  MapPin,
  ShoppingBag,
  Clock,
  FileText,
  Plus,
  CheckCircle,
  X,
  ChevronRight,
  Eye,
  ShieldCheck,
  Star,
} from "lucide-react";

export interface AdminCustomer {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  joinedDate: string;
  address: string;
  city: string;
  totalOrders: number;
  totalSpent: number;
  status: "Active" | "VIP" | "Inactive";
  notes: string[];
  orderHistory: {
    id: string;
    date: string;
    amount: number;
    status: string;
    itemsCount: number;
  }[];
}

const MOCK_CUSTOMERS: AdminCustomer[] = [
  {
    id: "CUST-101",
    name: "Tanvir Hasan",
    email: "tanvir.hasan@example.com",
    phone: "01700000000",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
    joinedDate: "Jan 15, 2026",
    address: "House 42, Road 11, Block D, Banani",
    city: "Dhaka",
    totalOrders: 12,
    totalSpent: 485.50,
    status: "VIP",
    notes: [
      "VIP customer - highly frequent purchaser of tech gadgets.",
      "Prefers evening delivery after 6:00 PM.",
    ],
    orderHistory: [
      { id: "SHK-582910", date: "May 12, 2026", amount: 36.23, status: "In-Transit", itemsCount: 1 },
      { id: "SHK-410298", date: "April 28, 2026", amount: 68.00, status: "Delivered", itemsCount: 1 },
      { id: "SHK-301928", date: "March 14, 2026", amount: 142.50, status: "Delivered", itemsCount: 3 },
    ],
  },
  {
    id: "CUST-102",
    name: "Nusrat Jahan",
    email: "nusrat.jahan@example.com",
    phone: "01811111111",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    joinedDate: "Feb 02, 2026",
    address: "GEC Circle, Nasirabad",
    city: "Chittagong",
    totalOrders: 5,
    totalSpent: 210.00,
    status: "Active",
    notes: ["Verified buyer with zero return history."],
    orderHistory: [
      { id: "SHK-481920", date: "May 11, 2026", amount: 54.60, status: "Processing", itemsCount: 1 },
      { id: "SHK-291029", date: "Feb 18, 2026", amount: 155.40, status: "Delivered", itemsCount: 2 },
    ],
  },
  {
    id: "CUST-103",
    name: "Mahmudur Rahman",
    email: "mahmudur@example.com",
    phone: "01922222222",
    avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80",
    joinedDate: "March 10, 2026",
    address: "Zindabazar, Sylhet City",
    city: "Sylhet",
    totalOrders: 3,
    totalSpent: 125.80,
    status: "Active",
    notes: ["Requested gift wrapping on past orders."],
    orderHistory: [
      { id: "SHK-392019", date: "May 10, 2026", amount: 71.40, status: "Shipped", itemsCount: 1 },
    ],
  },
  {
    id: "CUST-104",
    name: "Sultana Razia",
    email: "sultana@example.com",
    phone: "01633333333",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80",
    joinedDate: "April 05, 2026",
    address: "Shaheb Bazar, Rajshahi",
    city: "Rajshahi",
    totalOrders: 2,
    totalSpent: 85.90,
    status: "Active",
    notes: [],
    orderHistory: [
      { id: "SHK-281902", date: "May 08, 2026", amount: 35.98, status: "Delivered", itemsCount: 1 },
    ],
  },
];

export default function AdminCustomerManagementPage() {
  const [customers, setCustomers] = useState<AdminCustomer[]>(MOCK_CUSTOMERS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState<AdminCustomer | null>(null);
  const [newNoteInput, setNewNoteInput] = useState("");
  const [toastMessage, setToastMessage] = useState("");

  const showNotification = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3000);
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCustomer || !newNoteInput.trim()) return;

    const updatedNotes = [...selectedCustomer.notes, newNoteInput.trim()];
    const updatedCustomer = { ...selectedCustomer, notes: updatedNotes };

    setSelectedCustomer(updatedCustomer);
    setCustomers((prev) =>
      prev.map((c) => (c.id === selectedCustomer.id ? updatedCustomer : c))
    );

    setNewNoteInput("");
    showNotification("Customer note added successfully.");
  };

  const filteredCustomers = customers.filter((cust) => {
    const query = searchQuery.toLowerCase();
    return (
      cust.name.toLowerCase().includes(query) ||
      cust.email.toLowerCase().includes(query) ||
      cust.phone.includes(query) ||
      cust.city.toLowerCase().includes(query)
    );
  });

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
            <span className="text-gray-900 font-bold">Customer Management</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 flex items-center gap-2">
                <Users className="w-7 h-7 text-[#2d7a4c]" /> Customer Directory & CRM Suite
              </h1>
              <p className="text-xs text-gray-500 mt-1">
                View customer profiles, delivery addresses, order histories, and staff CRM notes.
              </p>
            </div>

            {/* Search Bar */}
            <div className="relative w-full sm:w-72">
              <input
                type="text"
                placeholder="Search name, email, phone..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#f4f6f5] border border-gray-200 text-xs font-bold rounded-full pl-9 pr-4 py-2.5 text-gray-900 focus:outline-none focus:border-[#2d7a4c]"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Admin Customer Table */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full space-y-6">
        {toastMessage && (
          <div className="p-3.5 rounded-2xl bg-[#eaf5ef] border border-[#d2e8db] text-[#2d7a4c] text-xs font-bold flex items-center gap-2 shadow-xs">
            <CheckCircle className="w-4 h-4 shrink-0" /> {toastMessage}
          </div>
        )}

        <div className="bg-white rounded-3xl border border-gray-100 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#f8faf9] text-gray-400 font-black uppercase tracking-wider text-[10px] border-b border-gray-100">
                <tr>
                  <th className="py-3.5 px-4">Customer Profile</th>
                  <th className="py-3.5 px-4">Contact Details</th>
                  <th className="py-3.5 px-4">Location</th>
                  <th className="py-3.5 px-4">Total Orders</th>
                  <th className="py-3.5 px-4">Total Spent</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium">
                {filteredCustomers.map((cust) => (
                  <tr key={cust.id} className="hover:bg-gray-50/80 transition-colors">
                    {/* Customer Profile */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <img src={cust.avatar} alt={cust.name} className="w-10 h-10 rounded-full object-cover border border-gray-200 shrink-0" />
                        <div>
                          <span className="font-extrabold text-gray-900 block">{cust.name}</span>
                          <span className="text-[10px] text-gray-400 font-mono">Member since {cust.joinedDate}</span>
                        </div>
                      </div>
                    </td>

                    {/* Contact Details */}
                    <td className="py-3.5 px-4 space-y-0.5">
                      <span className="font-bold text-gray-800 block">{cust.email}</span>
                      <span className="text-[10px] text-gray-500 font-medium">{cust.phone}</span>
                    </td>

                    {/* Location */}
                    <td className="py-3.5 px-4 font-bold text-gray-800">
                      {cust.city}
                    </td>

                    {/* Total Orders */}
                    <td className="py-3.5 px-4 font-extrabold text-gray-900">
                      {cust.totalOrders} Orders
                    </td>

                    {/* Total Spent */}
                    <td className="py-3.5 px-4 font-black text-[#2d7a4c]">
                      ${cust.totalSpent.toFixed(2)}
                    </td>

                    {/* Status */}
                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black ${
                        cust.status === "VIP"
                          ? "bg-purple-50 text-purple-600 border border-purple-200"
                          : "bg-[#eaf5ef] text-[#2d7a4c]"
                      }`}>
                        {cust.status}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => setSelectedCustomer(cust)}
                        className="px-3.5 py-1.5 rounded-xl bg-[#2d7a4c] hover:bg-[#23633d] text-white transition-all text-xs font-bold inline-flex items-center gap-1 shadow-xs"
                      >
                        <Eye className="w-3.5 h-3.5" /> View Profile & Notes
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Customer Details & CRM Drawer Modal */}
      {selectedCustomer && (
        <div className="fixed inset-0 z-50 bg-gray-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto space-y-6 shadow-2xl relative border border-gray-100">
            <button
              onClick={() => setSelectedCustomer(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-900"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Profile Overview Card */}
            <div className="flex items-center gap-4 border-b border-gray-100 pb-4">
              <img src={selectedCustomer.avatar} alt={selectedCustomer.name} className="w-16 h-16 rounded-full object-cover border-2 border-[#2d7a4c]" />
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-black text-gray-900">{selectedCustomer.name}</h2>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                    selectedCustomer.status === "VIP" ? "bg-purple-50 text-purple-600" : "bg-[#eaf5ef] text-[#2d7a4c]"
                  }`}>
                    {selectedCustomer.status} Customer
                  </span>
                </div>
                <p className="text-xs text-gray-500 font-medium">
                  {selectedCustomer.email} • {selectedCustomer.phone}
                </p>
                <p className="text-[11px] text-gray-400">
                  Primary Address: {selectedCustomer.address}, {selectedCustomer.city}
                </p>
              </div>
            </div>

            {/* Lifetime Stats */}
            <div className="grid grid-cols-2 gap-4 text-center bg-[#f8faf9] p-4 rounded-2xl border border-gray-100">
              <div>
                <span className="text-[10px] font-bold uppercase text-gray-400">Lifetime Orders</span>
                <h4 className="text-lg font-black text-gray-900">{selectedCustomer.totalOrders}</h4>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase text-gray-400">Total Revenue Spent</span>
                <h4 className="text-lg font-black text-[#2d7a4c]">${selectedCustomer.totalSpent.toFixed(2)}</h4>
              </div>
            </div>

            {/* Customer Order History */}
            <div className="space-y-3">
              <h3 className="text-xs font-black uppercase tracking-wider text-gray-400">Order History ({selectedCustomer.orderHistory.length})</h3>
              <div className="divide-y divide-gray-100 border border-gray-100 rounded-2xl overflow-hidden">
                {selectedCustomer.orderHistory.map((ord) => (
                  <div key={ord.id} className="p-3 flex items-center justify-between text-xs font-medium">
                    <div>
                      <span className="font-extrabold text-gray-900 block">{ord.id}</span>
                      <span className="text-[10px] text-gray-400">{ord.date} • {ord.itemsCount} Items</span>
                    </div>
                    <div className="text-right">
                      <span className="font-black text-[#2d7a4c] block">${ord.amount.toFixed(2)}</span>
                      <span className="text-[10px] font-bold text-gray-500">{ord.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Internal Staff Notes */}
            <div className="space-y-3 pt-2">
              <h3 className="text-xs font-black uppercase tracking-wider text-gray-400 flex items-center gap-1">
                <FileText className="w-4 h-4 text-[#2d7a4c]" /> Internal Staff CRM Notes
              </h3>

              <div className="space-y-2 max-h-36 overflow-y-auto">
                {selectedCustomer.notes.length > 0 ? (
                  selectedCustomer.notes.map((note, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-[#f4f6f5] text-xs text-gray-700 font-medium">
                      "{note}"
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-gray-400 italic">No notes added for this customer yet.</p>
                )}
              </div>

              {/* Add Note Form */}
              <form onSubmit={handleAddNote} className="flex gap-2 pt-2">
                <input
                  type="text"
                  placeholder="Add internal staff note..."
                  value={newNoteInput}
                  onChange={(e) => setNewNoteInput(e.target.value)}
                  className="flex-1 bg-[#f4f6f5] border border-gray-200 text-xs rounded-xl px-3 py-2 text-gray-900 focus:outline-none focus:border-[#2d7a4c]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#2d7a4c] hover:bg-[#23633d] text-white text-xs font-bold transition-all shadow-xs"
                >
                  Add Note
                </button>
              </form>
            </div>
          </div>
        </div>
      )}    </div>
  );
}
