"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShieldAlert,
  Search,
  Lock,
  UserCheck,
  KeyRound,
  Sliders,
  AlertTriangle,
  CheckCircle,
  FileText,
  Clock,
} from "lucide-react";

export interface SecurityAuditLog {
  id: string;
  user: string;
  role: string;
  action: string;
  ipAddress: string;
  status: "Success" | "Warning" | "Blocked";
  timestamp: string;
}

const MOCK_AUDIT_LOGS: SecurityAuditLog[] = [
  { id: "AUD-8910", user: "Tanvir Hasan (Admin)", role: "Super Admin", action: "Updated System RBAC Role Permissions", ipAddress: "103.230.104.12", status: "Success", timestamp: "May 12, 2026, 11:15 AM" },
  { id: "AUD-8909", user: "System Rate Limiter", role: "Security Middleware", action: "Rate limit triggered (120 req/min from 182.160.99.4)", ipAddress: "182.160.99.4", status: "Blocked", timestamp: "May 12, 2026, 10:45 AM" },
  { id: "AUD-8908", user: "Nusrat Manager", role: "Store Manager", action: "Executed Database Automated Backup #BK-2026-0512", ipAddress: "103.230.104.18", status: "Success", timestamp: "May 12, 2026, 09:00 AM" },
  { id: "AUD-8907", user: "Unknown User", role: "Guest", action: "Failed admin login attempt (3 invalid passwords)", ipAddress: "203.112.220.5", status: "Warning", timestamp: "May 11, 2026, 11:30 PM" },
  { id: "AUD-8906", user: "Mahmud Inventory", role: "Inventory Staff", action: "Manual stock adjustment on product SKU-SHK-106", ipAddress: "103.230.104.22", status: "Success", timestamp: "May 11, 2026, 04:20 PM" },
];

export default function AdminAuditLogsPage() {
  const [logs, setLogs] = useState<SecurityAuditLog[]>(MOCK_AUDIT_LOGS);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredLogs = logs.filter((log) => {
    const matchesStatus = statusFilter === "all" || log.status.toLowerCase() === statusFilter;
    const matchesSearch =
      log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.ipAddress.includes(searchQuery);
    return matchesStatus && matchesSearch;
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
            <span className="text-gray-900 font-bold">Security Audit Logs</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 flex items-center gap-2">
                <ShieldAlert className="w-7 h-7 text-[#2d7a4c]" /> System Security & Activity Audit Trail
              </h1>
              <p className="text-xs text-gray-500 mt-1">
                Real-time security log tracking admin logins, role permission changes, rate limits, and system events.
              </p>
            </div>

            <div className="relative w-full sm:w-72">
              <input
                type="text"
                placeholder="Search user, IP address, action..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#f4f6f5] border border-gray-200 text-xs font-bold rounded-full pl-9 pr-4 py-2.5 text-gray-900 focus:outline-none focus:border-[#2d7a4c]"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full space-y-6">
        {/* Status Filter */}
        <div className="flex items-center gap-2 border-b border-gray-200 pb-2">
          {["all", "success", "warning", "blocked"].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all capitalize ${
                statusFilter === st
                  ? "bg-[#2d7a4c] text-white shadow-xs"
                  : "bg-white text-gray-700 hover:bg-[#eaf5ef] hover:text-[#2d7a4c] border border-gray-200"
              }`}
            >
              {st} Logs
            </button>
          ))}
        </div>

        {/* Audit Logs Table */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#f8faf9] text-gray-400 font-black uppercase text-[10px] border-b border-gray-100">
                <tr>
                  <th className="p-4">Audit Ref & Time</th>
                  <th className="p-4">User & Role</th>
                  <th className="p-4">Action Performed</th>
                  <th className="p-4">IP Address</th>
                  <th className="p-4 text-right">Security Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium">
                {filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-gray-50/80 transition-colors">
                    <td className="p-4 space-y-0.5">
                      <span className="font-extrabold text-gray-900 block">{log.id}</span>
                      <span className="text-[10px] text-gray-400">{log.timestamp}</span>
                    </td>
                    <td className="p-4 space-y-0.5">
                      <span className="font-bold text-gray-900 block">{log.user}</span>
                      <span className="text-[10px] text-[#2d7a4c] font-bold">{log.role}</span>
                    </td>
                    <td className="p-4 text-gray-700 font-medium max-w-xs">{log.action}</td>
                    <td className="p-4 font-mono text-gray-500">{log.ipAddress}</td>
                    <td className="p-4 text-right">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black ${
                        log.status === "Success"
                          ? "bg-[#eaf5ef] text-[#2d7a4c]"
                          : log.status === "Warning"
                          ? "bg-amber-50 text-amber-600"
                          : "bg-rose-50 text-rose-600"
                      }`}>
                        {log.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>    </div>
  );
}
