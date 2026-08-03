"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

const ADMIN_ROLES = ["Super Admin", "Store Manager", "Inventory Staff", "Support Staff"];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading) {
      if (!user) {
        router.replace("/auth/login");
      } else {
        const hasAdminRole = user.roles?.some(r => ADMIN_ROLES.includes(r));
        if (!hasAdminRole) {
          router.replace("/account");
        }
      }
    }
  }, [user, isLoading, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0f2419] flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-[#2d7a4c] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-white/60 text-sm font-bold">Loading admin panel…</p>
        </div>
      </div>
    );
  }

  if (!user || !user.roles?.some(r => ADMIN_ROLES.includes(r))) {
    return null; // Router will redirect
  }

  return (
    <div className="h-screen overflow-hidden flex bg-[#f8faf9]">
      {/* Static Sidebar — always visible, never scrolls */}
      <AdminSidebar />

      {/* Main Content Area — each page manages its own overflow-y-auto */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {children}
      </div>
    </div>
  );
}
