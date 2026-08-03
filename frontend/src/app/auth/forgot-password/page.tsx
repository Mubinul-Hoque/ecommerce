"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, ArrowRight, CheckCircle, KeyRound } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resetSent, setResetSent] = useState(false);

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setResetSent(true);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#f8faf9] flex flex-col text-gray-900">
      <Header />

      <main className="max-w-md mx-auto w-full px-4 py-12 flex-1 flex flex-col justify-center">
        <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-[#eaf5ef] text-[#2d7a4c] flex items-center justify-center mx-auto shadow-xs">
              <KeyRound className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-black text-gray-900">Forgot Password</h1>
            <p className="text-xs text-gray-500">
              Enter your registered email address to receive password reset instructions.
            </p>
          </div>

          {resetSent ? (
            <div className="p-4 rounded-2xl bg-[#eaf5ef] border border-[#d2e8db] text-[#2d7a4c] text-xs font-bold space-y-2 text-center">
              <CheckCircle className="w-6 h-6 mx-auto" />
              <p>A password reset link has been sent to <strong>{email}</strong>.</p>
              <p className="text-[10px] text-gray-500 font-normal">Please check your inbox & spam folders.</p>
            </div>
          ) : (
            <form onSubmit={handleResetPassword} className="space-y-4 text-xs font-medium">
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

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-6 rounded-2xl bg-[#2d7a4c] hover:bg-[#23633d] text-white font-extrabold text-xs shadow-md transition-all flex items-center justify-center gap-2"
              >
                {isSubmitting ? "Sending Reset Link..." : "Send Password Reset Link"}{" "}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          <div className="text-center border-t border-gray-100 pt-4 text-xs font-semibold text-gray-500">
            Remembered your password?{" "}
            <Link href="/auth/login" className="font-extrabold text-[#2d7a4c] hover:underline">
              Back to Sign In
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
