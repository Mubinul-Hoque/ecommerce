"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  Tag,
  BarChart2,
  Megaphone,
  Layers,
  Shield,
  ScrollText,
  FileText,
  Bell,
  Truck,
  LogOut,
  ChevronRight,
  Settings,
  Warehouse,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const NAV_ITEMS = [
  { href: "/admin/dashboard",       label: "Dashboard",       icon: LayoutDashboard },
  { href: "/admin/products",        label: "Products",        icon: Package },
  { href: "/admin/orders",          label: "Orders",          icon: ShoppingBag },
  { href: "/admin/customers",       label: "Customers",       icon: Users },
  { href: "/admin/categories",      label: "Categories",      icon: Layers },
  { href: "/admin/inventory",       label: "Inventory",       icon: Warehouse },
  { href: "/admin/marketing",       label: "Marketing",       icon: Megaphone },
  { href: "/admin/delivery-zones",  label: "Delivery Zones",  icon: Truck },
  { href: "/admin/analytics",       label: "Analytics",       icon: BarChart2 },
  { href: "/admin/cms",             label: "CMS Pages",       icon: FileText },
  { href: "/admin/notifications",   label: "Notifications",   icon: Bell },
  { href: "/admin/security",        label: "Security",        icon: Shield },
  { href: "/admin/audit-logs",      label: "Audit Logs",      icon: ScrollText },
];

export function AdminSidebar() {
  const pathname  = usePathname();
  const router    = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    router.push("/auth/login");
  };

  return (
    <aside className="w-64 shrink-0 bg-[#0f2419] text-white flex flex-col h-screen sticky top-0 overflow-hidden">
      {/* Brand */}
      <div className="px-6 py-5 border-b border-white/10">
        <Link href="/admin/dashboard" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-[#2d7a4c] flex items-center justify-center shadow-md">
            <Settings className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-base font-black tracking-tight text-white">Shoukheen</div>
            <div className="text-[10px] font-bold text-white/50 uppercase tracking-widest">Admin Panel</div>
          </div>
        </Link>
      </div>

      {/* User Badge */}
      {user && (
        <div className="px-4 py-3 border-b border-white/10">
          <div className="flex items-center gap-2.5 bg-white/5 rounded-xl px-3 py-2">
            <div className="w-8 h-8 rounded-full bg-[#2d7a4c] flex items-center justify-center text-white font-black text-sm shrink-0">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-bold text-white truncate">{user.name}</p>
              <p className="text-[10px] text-white/50 truncate">{user.roles?.[0] || "Admin"}</p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || (href !== "/admin/dashboard" && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all group ${
                active
                  ? "bg-[#2d7a4c] text-white shadow-md shadow-[#2d7a4c]/30"
                  : "text-white/60 hover:text-white hover:bg-white/10"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="flex-1">{label}</span>
              {active && <ChevronRight className="w-3.5 h-3.5 opacity-60" />}
            </Link>
          );
        })}
      </nav>

      {/* Footer Actions */}
      <div className="px-3 py-4 border-t border-white/10 space-y-1">
        <Link
          href="/"
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold text-white/60 hover:text-white hover:bg-white/10 transition-all"
        >
          <ChevronRight className="w-4 h-4 shrink-0 rotate-180" />
          View Store
        </Link>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold text-rose-400 hover:text-white hover:bg-rose-600/30 transition-all"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
