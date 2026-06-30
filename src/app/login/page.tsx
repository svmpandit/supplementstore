"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { loginUser } from "@/lib/userService";
import { LogoSVG } from "@/components/common/Logo";
import { ArrowLeft, Lock, Mail, AlertCircle } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await loginUser(email, password);
      router.push("/");
      router.refresh();
    } catch (err: any) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const fillDemoCreds = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword("password123");
  };

  return (
    <div className="flex min-h-screen flex-col justify-center px-6 py-12 lg:px-8 bg-gray-50">
      
      {/* Back to Home Link */}
      <Link 
        href="/" 
        className="absolute top-6 left-6 inline-flex items-center gap-1.5 text-sm font-bold text-gray-500 hover:text-brand-red transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Store
      </Link>

      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <div className="mx-auto h-16 w-16 text-brand-red">
          <LogoSVG className="h-full w-full" />
        </div>
        <h2 className="mt-4 text-3xl font-black tracking-tight text-gray-800">
          Sign In
        </h2>
        <p className="mt-1.5 text-xs font-bold text-gray-400">
          Access your e-commerce profile and check order history
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white px-6 py-8 shadow-xl rounded-3xl border border-gray-100">
          
          <form className="space-y-5" onSubmit={handleLogin}>
            
            {/* Email Input */}
            <div>
              <label htmlFor="login-email" className="block text-sm font-extrabold text-gray-750 mb-1.5">
                Email address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <Mail className="h-4 w-4" />
                </div>
                <input
                  id="login-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red bg-gray-50 text-sm font-medium transition-all"
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label htmlFor="login-pass" className="block text-sm font-extrabold text-gray-750 mb-1.5">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <Lock className="h-4 w-4" />
                </div>
                <input
                  id="login-pass"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min. 6 characters"
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red bg-gray-50 text-sm font-medium transition-all"
                />
              </div>
            </div>

            {error && (
              <div className="flex gap-2 p-3.5 rounded-xl bg-red-50 border border-red-100 text-red-700 text-xs font-bold items-center leading-normal">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 h-12 rounded-xl bg-brand-red text-white hover:bg-brand-red-dark font-black text-sm shadow-md transition-all active:scale-[0.99] disabled:bg-gray-300"
            >
              {loading ? (
                <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          {/* Quick Demo Credentials */}
          <div className="mt-6 border-t border-gray-100 pt-5 space-y-3">
            <p className="text-[10px] font-black text-gray-450 uppercase tracking-widest text-center">
              Quick Demo Login
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => fillDemoCreds("john@example.com")}
                className="py-2.5 px-3 bg-brand-peach border border-brand-peach-dark rounded-xl text-brand-red text-xs font-black hover:bg-brand-peach-dark transition-colors"
              >
                Customer Demo
              </button>
              <button
                type="button"
                onClick={() => fillDemoCreds(`admin@${siteConfig.emails[0].split("@")[1]}`)}
                className="py-2.5 px-3 bg-gray-50 border border-gray-100 rounded-xl text-gray-700 text-xs font-black hover:bg-gray-150 transition-colors"
              >
                Admin Demo
              </button>
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-gray-450 font-bold">
            Don't have an account?{" "}
            <Link href="/register" className="text-brand-red hover:underline font-black">
              Register Here
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}
