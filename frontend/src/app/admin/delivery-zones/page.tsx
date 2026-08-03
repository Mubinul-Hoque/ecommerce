"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Truck,
  MapPin,
  Plus,
  Pencil,
  Trash2,
  Check,
  X,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  ToggleLeft,
  ToggleRight,
  Save,
  RefreshCw,
} from "lucide-react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

// All Bangladesh districts for the district picker
const ALL_DISTRICTS = [
  "Dhaka","Dhaka Metro","Dhaka North","Dhaka South","Mirpur","Gulshan","Banani","Dhanmondi","Uttara","Badda","Mohammadpur","Rampura","Tejgaon",
  "Gazipur","Narayanganj","Narsingdi","Manikganj","Munshiganj","Kishoreganj","Tangail","Rajbari","Faridpur","Madaripur","Gopalganj","Shariatpur",
  "Chittagong","Cox's Bazar","Rangamati","Bandarban","Khagrachhari","Feni","Lakshmipur","Noakhali","Comilla","Chandpur","Brahmanbaria",
  "Sylhet","Moulvibazar","Habiganj","Sunamganj",
  "Rajshahi","Bogura","Chapainawabganj","Naogaon","Pabna","Sirajganj","Natore","Joypurhat",
  "Khulna","Bagerhat","Satkhira","Jessore","Jhenaidah","Magura","Narail","Kushtia","Chuadanga","Meherpur",
  "Barisal","Bhola","Patuakhali","Pirojpur","Jhalokati","Barguna",
  "Rangpur","Dinajpur","Gaibandha","Kurigram","Lalmonirhat","Nilphamari","Panchagarh","Thakurgaon",
  "Mymensingh","Jamalpur","Netrokona","Sherpur",
].sort();

interface Zone {
  id: number;
  zone_name: string;
  districts: string[];
  charge: number;
  estimated_days: number;
  is_active: boolean;
  sort_order: number;
}

const emptyForm = { zone_name: "", charge: "", estimated_days: "2", sort_order: "0", districts: [] as string[], is_active: true };

export default function AdminDeliveryZonesPage() {
  const [zones, setZones] = useState<Zone[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{ type: "success" | "error"; msg: string } | null>(null);

  // Edit inline charge states
  const [editingChargeId, setEditingChargeId] = useState<number | null>(null);
  const [chargeInput, setChargeInput] = useState("");

  // Expanded districts accordion
  const [expandedId, setExpandedId] = useState<number | null>(null);

  // Create / Edit modal
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");
  const [editZone, setEditZone] = useState<Zone | null>(null);
  const [form, setForm] = useState({ ...emptyForm });
  const [saving, setSaving] = useState(false);

  const showToast = (type: "success" | "error", msg: string) => {
    setToast({ type, msg });
    setTimeout(() => setToast(null), 3500);
  };

  const loadZones = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/admin/delivery-zones`, {
        headers: { Accept: "application/json" },
      });
      const json = await res.json();
      if (json.success) setZones(json.data);
    } catch {
      showToast("error", "Failed to load delivery zones.");
    }
    setLoading(false);
  };

  useEffect(() => { loadZones(); }, []);

  // ─── Quick Charge Edit ────────────────────────────────────────────────────
  const startEditCharge = (zone: Zone) => {
    setEditingChargeId(zone.id);
    setChargeInput(String(zone.charge));
  };

  const saveCharge = async (zone: Zone) => {
    const newCharge = parseFloat(chargeInput);
    if (isNaN(newCharge) || newCharge < 0) { showToast("error", "Invalid charge amount."); return; }
    try {
      const res = await fetch(`${API_BASE}/admin/delivery-zones/${zone.id}/charge`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ charge: newCharge }),
      });
      const json = await res.json();
      if (json.success) {
        setZones(prev => prev.map(z => z.id === zone.id ? { ...z, charge: newCharge } : z));
        showToast("success", json.message);
      } else {
        showToast("error", json.message || "Update failed.");
      }
    } catch {
      showToast("error", "Server error.");
    }
    setEditingChargeId(null);
  };

  // ─── Toggle Active ────────────────────────────────────────────────────────
  const toggleActive = async (zone: Zone) => {
    try {
      const res = await fetch(`${API_BASE}/admin/delivery-zones/${zone.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ is_active: !zone.is_active }),
      });
      const json = await res.json();
      if (json.success) {
        setZones(prev => prev.map(z => z.id === zone.id ? { ...z, is_active: !zone.is_active } : z));
        showToast("success", `Zone ${!zone.is_active ? "activated" : "deactivated"}.`);
      }
    } catch { showToast("error", "Server error."); }
  };

  // ─── Delete Zone ──────────────────────────────────────────────────────────
  const deleteZone = async (zone: Zone) => {
    if (!confirm(`Delete zone "${zone.zone_name}"? This cannot be undone.`)) return;
    try {
      const res = await fetch(`${API_BASE}/admin/delivery-zones/${zone.id}`, {
        method: "DELETE",
        headers: { Accept: "application/json" },
      });
      const json = await res.json();
      if (json.success) {
        setZones(prev => prev.filter(z => z.id !== zone.id));
        showToast("success", json.message);
      }
    } catch { showToast("error", "Server error."); }
  };

  // ─── Open Modal ───────────────────────────────────────────────────────────
  const openCreate = () => {
    setModalMode("create");
    setEditZone(null);
    setForm({ ...emptyForm });
    setShowModal(true);
  };

  const openEdit = (zone: Zone) => {
    setModalMode("edit");
    setEditZone(zone);
    setForm({
      zone_name: zone.zone_name,
      charge: String(zone.charge),
      estimated_days: String(zone.estimated_days),
      sort_order: String(zone.sort_order),
      districts: [...zone.districts],
      is_active: zone.is_active,
    });
    setShowModal(true);
  };

  // ─── District toggle inside form ──────────────────────────────────────────
  const toggleDistrict = (d: string) => {
    setForm(f => ({
      ...f,
      districts: f.districts.includes(d) ? f.districts.filter(x => x !== d) : [...f.districts, d],
    }));
  };

  // ─── Save Modal ───────────────────────────────────────────────────────────
  const saveZone = async () => {
    if (!form.zone_name.trim()) { showToast("error", "Zone name is required."); return; }
    if (form.districts.length === 0) { showToast("error", "Select at least one district."); return; }
    if (isNaN(parseFloat(form.charge)) || parseFloat(form.charge) < 0) { showToast("error", "Invalid charge."); return; }

    setSaving(true);
    const payload = {
      zone_name:      form.zone_name,
      districts:      form.districts,
      charge:         parseFloat(form.charge),
      estimated_days: parseInt(form.estimated_days) || 2,
      sort_order:     parseInt(form.sort_order) || 0,
      is_active:      form.is_active,
    };

    try {
      const url = modalMode === "create"
        ? `${API_BASE}/admin/delivery-zones`
        : `${API_BASE}/admin/delivery-zones/${editZone!.id}`;
      const method = modalMode === "create" ? "POST" : "PUT";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (json.success) {
        showToast("success", json.message);
        setShowModal(false);
        loadZones();
      } else {
        showToast("error", json.message || "Failed to save.");
      }
    } catch { showToast("error", "Server error."); }
    setSaving(false);
  };

  return (
    <div className="flex-1 overflow-y-auto bg-[#f8faf9]">
      {/* Page Header */}
      <div className="bg-white border-b border-gray-100 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 mb-1">
            <Link href="/" className="hover:text-[#2d7a4c]">Home</Link>
            <span>/</span>
            <Link href="/admin/dashboard" className="hover:text-[#2d7a4c]">Admin</Link>
            <span>/</span>
            <span className="text-gray-900 font-bold">Delivery Zones</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 flex items-center gap-2">
                <Truck className="w-7 h-7 text-[#2d7a4c]" /> Delivery Zone Management
              </h1>
              <p className="text-xs text-gray-500 mt-1">
                Configure district-based shipping charges. Changes apply immediately at checkout.
              </p>
            </div>
            <button
              onClick={openCreate}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2d7a4c] hover:bg-[#23633d] text-white font-bold text-xs shadow-md transition-all shrink-0"
            >
              <Plus className="w-4 h-4" /> Add New Zone
            </button>
          </div>
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <div className={`fixed top-4 right-4 z-[999] px-5 py-3 rounded-2xl shadow-xl text-sm font-bold flex items-center gap-2 transition-all ${
          toast.type === "success" ? "bg-[#2d7a4c] text-white" : "bg-rose-500 text-white"
        }`}>
          {toast.type === "success" ? <Check className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
          {toast.msg}
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full space-y-6">

        {/* Summary Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Total Zones", value: zones.length, color: "text-gray-900" },
            { label: "Active Zones", value: zones.filter(z => z.is_active).length, color: "text-[#2d7a4c]" },
            { label: "Inside Dhaka", value: `৳${zones.find(z => z.zone_name.includes("Inside Dhaka"))?.charge ?? 60}`, color: "text-blue-600" },
            { label: "Outside Dhaka", value: `৳${zones.find(z => z.zone_name.includes("Outside Dhaka"))?.charge ?? 120}`, color: "text-orange-600" },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-2xl border border-gray-100 p-4 shadow-xs text-center">
              <div className={`text-2xl font-black ${s.color}`}>{s.value}</div>
              <div className="text-[11px] font-bold text-gray-500 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Zones Table */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-xs overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#2d7a4c]" /> All Delivery Zones
            </h2>
            <button onClick={loadZones} className="p-2 rounded-xl hover:bg-gray-100 text-gray-500 transition-colors" title="Refresh">
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

          {loading ? (
            <div className="p-12 text-center text-sm font-bold text-gray-400">Loading zones…</div>
          ) : zones.length === 0 ? (
            <div className="p-12 text-center text-sm font-bold text-gray-400">No delivery zones found. Add one to get started.</div>
          ) : (
            <div className="divide-y divide-gray-100">
              {zones.map((zone) => (
                <div key={zone.id} className={`transition-colors ${zone.is_active ? "" : "opacity-60 bg-gray-50"}`}>
                  {/* Main Row */}
                  <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    {/* Zone Info */}
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <div className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${zone.is_active ? "bg-[#2d7a4c]" : "bg-gray-300"}`} />
                      <div className="min-w-0">
                        <h3 className="text-sm font-extrabold text-gray-900 truncate">{zone.zone_name}</h3>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-0.5 text-xs text-gray-500 font-medium">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" /> {zone.districts.length} districts
                          </span>
                          <span>• Est. {zone.estimated_days} day{zone.estimated_days !== 1 ? "s" : ""}</span>
                          <span>• Sort order: {zone.sort_order}</span>
                        </div>
                      </div>
                    </div>

                    {/* Charge (inline editable) */}
                    <div className="flex items-center gap-3 shrink-0">
                      {editingChargeId === zone.id ? (
                        <div className="flex items-center gap-1">
                          <span className="text-sm font-bold text-gray-500">৳</span>
                          <input
                            type="number"
                            min="0"
                            step="1"
                            value={chargeInput}
                            onChange={e => setChargeInput(e.target.value)}
                            onKeyDown={e => { if (e.key === "Enter") saveCharge(zone); if (e.key === "Escape") setEditingChargeId(null); }}
                            autoFocus
                            className="w-20 border border-[#2d7a4c] rounded-lg px-2 py-1 text-sm font-black text-gray-900 focus:outline-none"
                          />
                          <button onClick={() => saveCharge(zone)} className="p-1.5 rounded-lg bg-[#2d7a4c] text-white hover:bg-[#23633d]">
                            <Check className="w-3.5 h-3.5" />
                          </button>
                          <button onClick={() => setEditingChargeId(null)} className="p-1.5 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200">
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => startEditCharge(zone)}
                          className="group flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#eaf5ef] hover:bg-[#2d7a4c] text-[#2d7a4c] hover:text-white font-black text-base transition-all"
                          title="Click to edit charge"
                        >
                          ৳{zone.charge}
                          <Pencil className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                        </button>
                      )}

                      {/* District Expand Toggle */}
                      <button
                        onClick={() => setExpandedId(expandedId === zone.id ? null : zone.id)}
                        className="p-2 rounded-xl text-gray-500 hover:bg-gray-100 transition-colors"
                        title="View districts"
                      >
                        {expandedId === zone.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>

                      {/* Active Toggle */}
                      <button
                        onClick={() => toggleActive(zone)}
                        className={`p-1.5 rounded-xl transition-colors ${zone.is_active ? "text-[#2d7a4c] hover:bg-[#eaf5ef]" : "text-gray-400 hover:bg-gray-100"}`}
                        title={zone.is_active ? "Deactivate zone" : "Activate zone"}
                      >
                        {zone.is_active ? <ToggleRight className="w-5 h-5" /> : <ToggleLeft className="w-5 h-5" />}
                      </button>

                      {/* Edit */}
                      <button
                        onClick={() => openEdit(zone)}
                        className="p-2 rounded-xl text-gray-500 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                        title="Edit zone"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>

                      {/* Delete */}
                      <button
                        onClick={() => deleteZone(zone)}
                        className="p-2 rounded-xl text-gray-500 hover:bg-rose-50 hover:text-rose-600 transition-colors"
                        title="Delete zone"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Expanded Districts */}
                  {expandedId === zone.id && (
                    <div className="px-6 pb-4">
                      <div className="bg-[#f8faf9] rounded-2xl p-4 border border-gray-100">
                        <p className="text-[10px] font-black uppercase tracking-wider text-gray-400 mb-3">
                          Districts in this zone ({zone.districts.length})
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {zone.districts.map((d) => (
                            <span key={d} className="px-2.5 py-1 rounded-full bg-white border border-gray-200 text-xs font-bold text-gray-700">
                              {d}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Help card */}
        <div className="bg-[#eaf5ef] border border-[#d2e8db] rounded-2xl p-5 text-xs font-medium text-[#2d7a4c] space-y-1.5">
          <p className="font-extrabold text-sm">💡 How delivery charges work</p>
          <p>When a customer selects a district at checkout, the system automatically matches it to a zone and applies that zone&apos;s charge.</p>
          <p>• <strong>Click ৳amount</strong> on any zone to quickly edit just the charge inline.</p>
          <p>• Use the <strong>toggle</strong> to deactivate zones without deleting them.</p>
          <p>• If a district doesn&apos;t match any active zone, the highest charge zone is used as fallback.</p>
        </div>
      </main>

      {/* Create / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
              <h2 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
                <Truck className="w-5 h-5 text-[#2d7a4c]" />
                {modalMode === "create" ? "Create New Delivery Zone" : `Edit: ${editZone?.zone_name}`}
              </h2>
              <button onClick={() => setShowModal(false)} className="p-2 rounded-xl hover:bg-gray-100">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="px-6 py-5 space-y-5">
              {/* Zone Name */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">Zone Name *</label>
                <input
                  type="text"
                  value={form.zone_name}
                  onChange={e => setForm(f => ({ ...f, zone_name: e.target.value }))}
                  placeholder="e.g. Inside Dhaka City"
                  className="w-full bg-[#f4f6f5] border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-[#2d7a4c]"
                />
              </div>

              {/* Charge + Days */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">Delivery Charge (BDT) *</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-black text-gray-500">৳</span>
                    <input
                      type="number"
                      min="0"
                      step="1"
                      value={form.charge}
                      onChange={e => setForm(f => ({ ...f, charge: e.target.value }))}
                      placeholder="60"
                      className="w-full bg-[#f4f6f5] border border-gray-200 rounded-xl pl-7 pr-3.5 py-2.5 text-sm font-black text-gray-900 focus:outline-none focus:border-[#2d7a4c]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">Estimated Days *</label>
                  <input
                    type="number"
                    min="1"
                    max="30"
                    value={form.estimated_days}
                    onChange={e => setForm(f => ({ ...f, estimated_days: e.target.value }))}
                    className="w-full bg-[#f4f6f5] border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-[#2d7a4c]"
                  />
                </div>
              </div>

              {/* Sort Order + Active */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">Sort Order</label>
                  <input
                    type="number"
                    min="0"
                    value={form.sort_order}
                    onChange={e => setForm(f => ({ ...f, sort_order: e.target.value }))}
                    className="w-full bg-[#f4f6f5] border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-[#2d7a4c]"
                  />
                </div>
                <div className="flex flex-col justify-end">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.is_active}
                      onChange={e => setForm(f => ({ ...f, is_active: e.target.checked }))}
                      className="accent-[#2d7a4c] w-4 h-4"
                    />
                    <span className="text-xs font-bold text-gray-700">Zone is Active</span>
                  </label>
                </div>
              </div>

              {/* Districts Picker */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-gray-700">
                    Districts * <span className="font-semibold text-gray-400">({form.districts.length} selected)</span>
                  </label>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setForm(f => ({ ...f, districts: [...ALL_DISTRICTS] }))}
                      className="text-[11px] font-bold text-[#2d7a4c] hover:underline"
                    >Select All</button>
                    <span className="text-gray-300">|</span>
                    <button
                      onClick={() => setForm(f => ({ ...f, districts: [] }))}
                      className="text-[11px] font-bold text-rose-500 hover:underline"
                    >Clear</button>
                  </div>
                </div>
                <div className="border border-gray-200 rounded-2xl p-3 max-h-52 overflow-y-auto">
                  <div className="flex flex-wrap gap-1.5">
                    {ALL_DISTRICTS.map(d => {
                      const selected = form.districts.includes(d);
                      return (
                        <button
                          key={d}
                          type="button"
                          onClick={() => toggleDistrict(d)}
                          className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all ${
                            selected
                              ? "bg-[#2d7a4c] text-white shadow-xs"
                              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                          }`}
                        >
                          {d}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-bold text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={saveZone}
                disabled={saving}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#2d7a4c] hover:bg-[#23633d] text-white font-bold text-sm shadow-md transition-all disabled:opacity-60"
              >
                <Save className="w-4 h-4" />
                {saving ? "Saving…" : modalMode === "create" ? "Create Zone" : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}    </div>
  );
}
