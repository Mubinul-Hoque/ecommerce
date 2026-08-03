"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Lock,
  UserCheck,
  Database,
  Download,
  RotateCcw,
  Plus,
  CheckCircle,
  Clock,
  Server,
  Zap,
  HardDrive,
  FileCode,
} from "lucide-react";

export default function AdminSecurityPage() {
  const [activeTab, setActiveTab] = useState<"rbac" | "rate-limiting" | "backups">("rbac");

  // RBAC Roles State
  const [roles, setRoles] = useState([
    { role: "Super Admin", usersCount: 2, permissions: ["All System Permissions", "Full Database Access", "User Management"] },
    { role: "Store Manager", usersCount: 4, permissions: ["Manage Products", "Manage Orders", "View Analytics", "Manage Marketing"] },
    { role: "Inventory Staff", usersCount: 3, permissions: ["Manage Products", "Stock Control", "View Catalog"] },
    { role: "Support Staff", usersCount: 5, permissions: ["View Orders", "Manage Customer Profiles", "Send Notifications"] },
  ]);

  // Rate Limiting & Protection Settings
  const [rateLimitConfig, setRateLimitConfig] = useState({
    maxReqPerMin: 100,
    xssSanitization: true,
    sqlInjectionProtection: true,
    csrfTokenProtection: true,
  });

  // Backup Strategy State
  const [backups, setBackups] = useState([
    { id: "BK-2026-0512-DB", name: "Full Database Backup (Shoukheen_DB.sql.gz)", size: "48.5 MB", date: "Today, 03:00 AM", type: "Automated Daily" },
    { id: "BK-2026-0511-MEDIA", name: "Media Assets & Images Archive (Media.zip)", size: "412.0 MB", date: "Yesterday, 03:00 AM", type: "Automated Daily" },
    { id: "BK-2026-0505-FULL", name: "Complete System Snapshot (Full_Store.tar.gz)", size: "520.4 MB", date: "May 05, 2026", type: "Manual Backup" },
  ]);

  const [toastMessage, setToastMessage] = useState("");

  const showNotification = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3000);
  };

  const handleCreateBackup = () => {
    const newBk = {
      id: `BK-${new Date().toISOString().slice(0, 10)}-MANUAL`,
      name: `Instant Database Backup (Shoukheen_DB_${Date.now()}.sql.gz)`,
      size: "49.2 MB",
      date: "Just Now",
      type: "Manual Snapshot",
    };
    setBackups([newBk, ...backups]);
    showNotification("New database backup snapshot created successfully!");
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
            <span className="text-gray-900 font-bold">Security & Protection Suite</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 flex items-center gap-2">
                <ShieldCheck className="w-7 h-7 text-[#2d7a4c]" /> Security, RBAC & Backup Strategy Manager
              </h1>
              <p className="text-xs text-gray-500 mt-1">
                Configure role-based access control (RBAC), rate-limiting rules, threat protection, and automated backups.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href="/admin/audit-logs"
                className="px-4 py-2.5 rounded-2xl bg-white border border-gray-200 text-gray-800 font-extrabold text-xs hover:bg-gray-50 transition-all flex items-center gap-1.5"
              >
                View Audit Logs
              </Link>
              <button
                onClick={handleCreateBackup}
                className="px-4 py-2.5 rounded-2xl bg-[#2d7a4c] hover:bg-[#23633d] text-white font-extrabold text-xs shadow-xs transition-all flex items-center gap-1.5"
              >
                <Database className="w-4 h-4" /> Create Instant Backup
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Admin Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full space-y-6">
        {toastMessage && (
          <div className="p-3.5 rounded-2xl bg-[#eaf5ef] border border-[#d2e8db] text-[#2d7a4c] text-xs font-bold flex items-center gap-2 shadow-xs">
            <CheckCircle className="w-4 h-4 shrink-0" /> {toastMessage}
          </div>
        )}

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 border-b border-gray-200 overflow-x-auto pb-2">
          {[
            { id: "rbac", label: "Role-Based Access Control (RBAC)", icon: UserCheck },
            { id: "rate-limiting", label: "Threat Protection & Rate Limiting", icon: Zap },
            { id: "backups", label: `Backup Strategy (${backups.length} Backups)`, icon: Database },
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

        {/* Tab 1: RBAC Matrix */}
        {activeTab === "rbac" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {roles.map((r, idx) => (
              <div key={idx} className="p-6 rounded-3xl bg-white border border-gray-100 space-y-4 shadow-2xs">
                <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                  <div>
                    <h3 className="text-base font-black text-gray-900">{r.role}</h3>
                    <span className="text-xs text-gray-400 font-medium">{r.usersCount} Active Staff Members</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#eaf5ef] text-[#2d7a4c] text-[10px] font-black uppercase">
                    Configured
                  </span>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold uppercase text-gray-400">Granted Permissions:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {r.permissions.map((perm, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-xl bg-[#f4f6f5] text-gray-800 text-xs font-extrabold border border-gray-200">
                        {perm}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Rate Limiting & Threat Protection */}
        {activeTab === "rate-limiting" && (
          <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 space-y-6 shadow-xs max-w-2xl">
            <h2 className="text-base font-extrabold text-gray-900 border-b border-gray-100 pb-3">
              Web Application Security Controls
            </h2>

            <div className="space-y-4 text-xs font-medium">
              <div className="p-4 rounded-2xl bg-white border border-gray-200 flex items-center justify-between">
                <div>
                  <h4 className="font-extrabold text-gray-900">API Rate Limiting Window</h4>
                  <p className="text-[11px] text-gray-500">Maximum HTTP requests per 1-minute window per IP.</p>
                </div>
                <input
                  type="number"
                  value={rateLimitConfig.maxReqPerMin}
                  onChange={(e) => setRateLimitConfig({ ...rateLimitConfig, maxReqPerMin: parseInt(e.target.value, 10) || 100 })}
                  className="w-24 bg-[#f4f6f5] border border-gray-200 text-xs font-black text-center rounded-xl py-2"
                />
              </div>

              <div className="p-4 rounded-2xl bg-white border border-gray-200 flex items-center justify-between">
                <div>
                  <h4 className="font-extrabold text-gray-900">XSS Protection & HTML Sanitization</h4>
                  <p className="text-[11px] text-gray-500">Sanitizes inputs against Cross-Site Scripting attacks.</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#eaf5ef] text-[#2d7a4c] font-black">Active</span>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-gray-200 flex items-center justify-between">
                <div>
                  <h4 className="font-extrabold text-gray-900">SQL Injection Protection</h4>
                  <p className="text-[11px] text-gray-500">Parameterized queries & prepared statement guards.</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#eaf5ef] text-[#2d7a4c] font-black">Active</span>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-gray-200 flex items-center justify-between">
                <div>
                  <h4 className="font-extrabold text-gray-900">CSRF Token Verification</h4>
                  <p className="text-[11px] text-gray-500">SameSite cookie policy & anti-CSRF token verification.</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#eaf5ef] text-[#2d7a4c] font-black">Active</span>
              </div>

              <button
                onClick={() => showNotification("Security policies updated successfully.")}
                className="px-6 py-2.5 rounded-full bg-[#2d7a4c] text-white font-extrabold text-xs shadow-md hover:bg-[#23633d]"
              >
                Save Security Settings
              </button>
            </div>
          </div>
        )}

        {/* Tab 3: Backup Strategy */}
        {activeTab === "backups" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-base font-extrabold text-gray-900">Database & Media Backup Strategy</h2>
                <p className="text-xs text-gray-500">Automated daily snapshots stored in encrypted off-site cloud storage.</p>
              </div>

              <button
                onClick={handleCreateBackup}
                className="px-4 py-2 rounded-xl bg-[#2d7a4c] text-white text-xs font-bold flex items-center gap-1 hover:bg-[#23633d]"
              >
                <Plus className="w-4 h-4" /> Instant Backup
              </button>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 shadow-xs overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#f8faf9] text-gray-400 font-black uppercase text-[10px] border-b border-gray-100">
                  <tr>
                    <th className="p-4">Backup Archive ID & Name</th>
                    <th className="p-4">Backup Strategy</th>
                    <th className="p-4">Archive Size</th>
                    <th className="p-4">Created Date</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 font-medium">
                  {backups.map((bk) => (
                    <tr key={bk.id}>
                      <td className="p-4 space-y-0.5">
                        <span className="font-extrabold text-gray-900 block">{bk.name}</span>
                        <span className="text-[10px] font-mono text-gray-400">{bk.id}</span>
                      </td>
                      <td className="p-4">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#eaf5ef] text-[#2d7a4c] text-[10px] font-bold">
                          {bk.type}
                        </span>
                      </td>
                      <td className="p-4 font-mono font-bold text-gray-800">{bk.size}</td>
                      <td className="p-4 text-gray-500">{bk.date}</td>
                      <td className="p-4 text-right space-x-2">
                        <button
                          onClick={() => showNotification(`Downloading archive ${bk.id}...`)}
                          className="px-3 py-1.5 rounded-xl bg-[#eaf5ef] hover:bg-[#2d7a4c] text-[#2d7a4c] hover:text-white font-bold text-xs transition-all inline-flex items-center gap-1"
                        >
                          <Download className="w-3.5 h-3.5" /> Download
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>    </div>
  );
}
