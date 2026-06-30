"use client";

import React, { useState, useEffect } from "react";
import { X, Home, Package, Info, PhoneCall, LogOut, LayoutDashboard, UserCheck } from "lucide-react";
import { LogoSVG } from "./Logo";
import { getCurrentUser, logoutUser } from "@/lib/userService";
import { User } from "@/types/user";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { siteConfig } from "@/config/site";

interface SidebarMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onCartOpen: () => void;
}

export const SidebarMenu: React.FC<SidebarMenuProps> = ({ isOpen, onClose, onCartOpen }) => {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (isOpen) {
      setUser(getCurrentUser());
    }
  }, [isOpen]);

  const handleLogout = async () => {
    await logoutUser();
    setUser(null);
    onClose();
    router.refresh();
    router.push("/");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      
      {/* Blurred Backdrop */}
      <div 
        className="fixed inset-0 bg-black/45 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Slide-out Menu Panel */}
      <div className="relative z-10 w-full max-w-sm bg-white/95 h-full shadow-2xl flex flex-col justify-between p-6 transform transition-transform duration-300 ease-in-out border-l border-gray-100">
        
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-6 border-b border-gray-100">
            <div className="flex items-center gap-2.5">
              <LogoSVG className="h-9 w-9 text-brand-red" />
              <div className="flex flex-col">
                <span className="text-sm font-extrabold text-brand-red leading-none">{siteConfig.brandWord1}</span>
                <span className="text-xs font-bold text-gray-700 leading-none">{siteConfig.brandWord2}</span>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="h-9 w-9 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* User Auth Action (Gradient Button) */}
          <div className="my-6">
            {user ? (
              <div className="flex flex-col gap-2 p-4 rounded-2xl bg-brand-peach border border-brand-peach-dark">
                <div className="flex items-center gap-2 text-brand-red-dark">
                  <UserCheck className="h-5 w-5" />
                  <span className="font-extrabold text-sm">Welcome back,</span>
                </div>
                <p className="font-black text-gray-800 text-lg leading-tight">{user.name}</p>
                <p className="text-xs text-gray-500">{user.email}</p>
                
                {user.role === "admin" && (
                  <Link 
                    href="/admin/dashboard" 
                    onClick={onClose}
                    className="mt-3 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-gray-900 text-white text-sm font-bold hover:bg-gray-800 transition-colors shadow-sm"
                  >
                    <LayoutDashboard className="h-4 w-4" />
                    Admin Dashboard
                  </Link>
                )}
              </div>
            ) : (
              <Link 
                href="/login"
                onClick={onClose}
                className="flex w-full items-center justify-center gap-2 h-12 rounded-xl bg-gradient-to-r from-orange-500 to-brand-red text-white font-black text-base shadow-lg hover:shadow-xl hover:scale-[1.01] transition-all duration-300"
              >
                Login / Sign Up
              </Link>
            )}
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-4">
            <Link 
              href="/"
              onClick={onClose}
              className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors group"
            >
              <div className="h-10 w-10 rounded-xl bg-brand-peach flex items-center justify-center text-brand-red group-hover:scale-105 transition-transform border border-brand-peach-dark">
                <Home className="h-5 w-5" />
              </div>
              <span className="font-black text-base text-gray-800">Home</span>
            </Link>

            <Link 
              href="/products"
              onClick={onClose}
              className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors group"
            >
              <div className="h-10 w-10 rounded-xl bg-brand-peach flex items-center justify-center text-brand-red group-hover:scale-105 transition-transform border border-brand-peach-dark">
                <Package className="h-5 w-5" />
              </div>
              <span className="font-black text-base text-gray-800">Products</span>
            </Link>

            <Link 
              href="/about"
              onClick={onClose}
              className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors group"
            >
              <div className="h-10 w-10 rounded-xl bg-brand-peach flex items-center justify-center text-brand-red group-hover:scale-105 transition-transform border border-brand-peach-dark">
                <Info className="h-5 w-5" />
              </div>
              <span className="font-black text-base text-gray-800">About</span>
            </Link>

            <Link 
              href="/contact"
              onClick={onClose}
              className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors group"
            >
              <div className="h-10 w-10 rounded-xl bg-brand-peach flex items-center justify-center text-brand-red group-hover:scale-105 transition-transform border border-brand-peach-dark">
                <PhoneCall className="h-5 w-5" />
              </div>
              <span className="font-black text-base text-gray-800">Contact</span>
            </Link>
          </nav>
        </div>

        {/* Footer actions */}
        {user && (
          <button
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 h-11 border border-red-200 text-red-600 hover:bg-red-50 font-bold text-sm rounded-xl transition-colors mt-auto"
          >
            <LogOut className="h-4 w-4" />
            Logout Account
          </button>
        )}

      </div>
    </div>
  );
};
