"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { loginUser } from "@/lib/userService";
import { LogoSVG } from "@/components/common/Logo";
import { ArrowLeft, Lock, Mail, AlertCircle } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function AdminLogin() {
  const defaultAdminEmail = `admin@${siteConfig.emails[0].split("@")[1]}`;
  const [email, setEmail] = useState(defaultAdminEmail);
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const user = await loginUser(email, password);
      if (user.role !== "admin") {
        throw new Error("Access Denied. You do not have administrator permissions.");
      }
      router.push("/admin/dashboard");
      router.refresh();
    } catch (err: any) {
      setError(err.message || "Admin authentication failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col justify-center px-6 py-12 lg:px-8 bg-gray-900 text-white">
      
      {/* Back to Home Link */}
      <Link 
        href="/" 
        className="absolute top-6 left-6 inline-flex items-center gap-1.5 text-sm font-bold text-gray-400 hover:text-brand-red transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Store
      </Link>

      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <div className="mx-auto h-16 w-16 text-brand-red">
          <LogoSVG className="h-full w-full" />
        </div>
        <h2 className="mt-4 text-3xl font-black tracking-tight text-white">
          Admin Portal
        </h2>
        <p className="mt-1.5 text-xs font-bold text-gray-400">
          Secure backend authentication for {siteConfig.name} shop managers
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-gray-800 px-6 py-8 shadow-2xl rounded-3xl border border-gray-700">
          
          <form className="space-y-5" onSubmit={handleAdminLogin}>
            
            {/* Email Input */}
            <div>
              <label htmlFor="adm-email" className="block text-sm font-extrabold text-gray-300 mb-1.5">
                Admin Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
                  <Mail className="h-4 w-4" />
                </div>
                <input
                  id="adm-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={`admin@${siteConfig.emails[0].split("@")[1]}`}
                  className="w-full pl-10 pr-4 py-3 border border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red bg-gray-850 text-sm font-medium transition-all text-white"
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label htmlFor="adm-pass" className="block text-sm font-extrabold text-gray-300 mb-1.5">
                Admin Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
                  <Lock className="h-4 w-4" />
                </div>
                <input
                  id="adm-pass"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter administrator password"
                  className="w-full pl-10 pr-4 py-3 border border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red bg-gray-850 text-sm font-medium transition-all text-white"
                />
              </div>
              <p className="text-[10px] text-gray-500 mt-1.5 font-bold">
                Quick Hint: You can use "password123" for testing the demo admin session.
              </p>
            </div>

            {error && (
              <div className="flex gap-2 p-3.5 rounded-xl bg-red-900/40 border border-red-800 text-red-300 text-xs font-bold items-center leading-normal">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 h-12 rounded-xl bg-brand-red text-white hover:bg-brand-red-dark font-black text-sm shadow-md transition-all active:scale-[0.99] disabled:bg-gray-700"
            >
              {loading ? (
                <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                "Authenticate Admin"
              )}
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}
