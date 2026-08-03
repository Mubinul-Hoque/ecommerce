"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, Mail, ArrowRight, ShieldCheck, CheckCircle, AlertCircle, Eye, EyeOff } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");

    const result = await login(email, password);
    setIsSubmitting(false);

    if (result.success) {
      setLoginSuccess(true);
      // Check if user is admin/manager — redirect to admin panel
      const savedUser = JSON.parse(localStorage.getItem("shoukheen_auth_user_v1") || "{}");
      const adminRoles = ["Super Admin", "Store Manager", "Inventory Staff", "Support Staff"];
      const isAdminUser = savedUser?.roles?.some((r: string) => adminRoles.includes(r));
      setTimeout(() => router.push(isAdminUser ? "/admin/dashboard" : "/account"), 1000);
    } else {
      setErrorMsg(result.message || "Login failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-[#f8faf9] flex flex-col text-gray-900">
      <Header />

      <main className="max-w-md mx-auto w-full px-4 py-12 flex-1 flex flex-col justify-center">
        <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-[#eaf5ef] text-[#2d7a4c] flex items-center justify-center mx-auto shadow-xs">
              <Lock className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-black text-gray-900">Welcome Back</h1>
            <p className="text-xs text-gray-500">
              Sign in to manage your orders, wishlist, address book &amp; account details.
            </p>
          </div>

          {loginSuccess && (
            <div className="p-3.5 rounded-2xl bg-[#eaf5ef] border border-[#d2e8db] text-[#2d7a4c] text-xs font-bold flex items-center gap-2">
              <CheckCircle className="w-4 h-4 shrink-0" /> Login successful! Redirecting...
            </div>
          )}

          {errorMsg && (
            <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 text-xs font-bold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" /> {errorMsg}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4 text-xs font-medium">
            <div>
              <label className="block text-gray-700 font-bold mb-1">Email Address *</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl pl-10 pr-3.5 py-2.5 focus:outline-none focus:border-[#2d7a4c]"
                />
                <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-gray-700 font-bold">Password *</label>
                <Link href="/auth/forgot-password" className="text-[11px] font-bold text-[#2d7a4c] hover:underline">
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl pl-10 pr-10 py-2.5 focus:outline-none focus:border-[#2d7a4c]"
                />
                <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1 focus:outline-none"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-6 rounded-2xl bg-[#2d7a4c] hover:bg-[#23633d] text-white font-extrabold text-xs shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {isSubmitting ? "Signing In..." : "Sign In to Account"}{" "}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="text-center border-t border-gray-100 pt-4 text-xs font-semibold text-gray-500">
            Don&apos;t have an account yet?{" "}
            <Link href="/auth/register" className="font-extrabold text-[#2d7a4c] hover:underline">
              Create Account
            </Link>
          </div>

          <div className="flex items-center justify-center gap-1.5 text-[11px] text-gray-400">
            <ShieldCheck className="w-3.5 h-3.5 text-[#2d7a4c]" />
            256-bit SSL Encrypted &amp; Secure Login
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
