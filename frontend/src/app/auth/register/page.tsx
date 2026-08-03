"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, Mail, Phone, Lock, ArrowRight, CheckCircle, AlertCircle } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useAuth } from "@/context/AuthContext";

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [registerSuccess, setRegisterSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");
    const result = await register(fullName, email, password, password);
    setIsSubmitting(false);
    if (result.success) {
      setRegisterSuccess(true);
      setTimeout(() => router.push("/account"), 1000);
    } else {
      setErrorMsg(result.message || "Registration failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-[#f8faf9] flex flex-col text-gray-900">
      <Header />

      <main className="max-w-md mx-auto w-full px-4 py-12 flex-1 flex flex-col justify-center">
        <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-[#eaf5ef] text-[#2d7a4c] flex items-center justify-center mx-auto shadow-xs">
              <User className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-black text-gray-900">Create Account</h1>
            <p className="text-xs text-gray-500">
              Join Shoukheen today to enjoy fast checkout, order tracking, and exclusive discounts.
            </p>
          </div>

          {registerSuccess && (
            <div className="p-3.5 rounded-2xl bg-[#eaf5ef] border border-[#d2e8db] text-[#2d7a4c] text-xs font-bold flex items-center gap-2">
              <CheckCircle className="w-4 h-4 shrink-0" /> Account created successfully! Redirecting...
            </div>
          )}

          {errorMsg && (
            <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 text-xs font-bold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" /> {errorMsg}
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-4 text-xs font-medium">
            <div>
              <label className="block text-gray-700 font-bold mb-1">Full Name *</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Tanvir Hasan"
                  className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl pl-10 pr-3.5 py-2.5 focus:outline-none focus:border-[#2d7a4c]"
                />
                <User className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 font-bold mb-1">Email Address *</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tanvir@example.com"
                  className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl pl-10 pr-3.5 py-2.5 focus:outline-none focus:border-[#2d7a4c]"
                />
                <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 font-bold mb-1">Phone Number *</label>
              <div className="relative">
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="01700000000"
                  className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl pl-10 pr-3.5 py-2.5 focus:outline-none focus:border-[#2d7a4c]"
                />
                <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 font-bold mb-1">Password *</label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl pl-10 pr-3.5 py-2.5 focus:outline-none focus:border-[#2d7a4c]"
                />
                <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-6 rounded-2xl bg-[#2d7a4c] hover:bg-[#23633d] text-white font-extrabold text-xs shadow-md transition-all flex items-center justify-center gap-2"
            >
              {isSubmitting ? "Registering..." : "Create New Account"}{" "}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="text-center border-t border-gray-100 pt-4 text-xs font-semibold text-gray-500">
            Already have an account?{" "}
            <Link href="/auth/login" className="font-extrabold text-[#2d7a4c] hover:underline">
              Sign In Here
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
