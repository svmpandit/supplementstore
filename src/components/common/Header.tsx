"use client";

import React from "react";
import { ShoppingBag, Menu } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { LogoSVG } from "./Logo";
import Link from "next/link";
import { siteConfig } from "@/config/site";

interface HeaderProps {
  onMenuToggle: () => void;
  onCartToggle: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuToggle, onCartToggle }) => {
  const { cartCount } = useCart();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo and Name */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="text-black group-hover:text-brand-red transition-colors duration-300">
            <LogoSVG className="h-10 w-10 sm:h-11 sm:w-11" />
          </div>
          <div className="flex flex-col">
            <span className="text-base sm:text-lg font-extrabold tracking-tight text-brand-red leading-none">
              {siteConfig.brandWord1}
            </span>
            <span className="text-sm sm:text-base font-black tracking-tight text-gray-800 leading-none">
              {siteConfig.brandWord2}
            </span>
          </div>
        </Link>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          
          {/* Cart Icon with badge */}
          <button 
            onClick={onCartToggle}
            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-brand-red text-white shadow-md hover:bg-brand-red-dark transition-all duration-300 hover:scale-105"
            aria-label="Shopping Cart"
          >
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-[10px] font-black text-brand-red border border-brand-red shadow-sm animate-pulse">
                {cartCount}
              </span>
            )}
          </button>

          {/* Hamburger Menu */}
          <button
            onClick={onMenuToggle}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-50 border border-gray-100 text-gray-700 hover:bg-gray-100 transition-all duration-300"
            aria-label="Open Menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>

      </div>
    </header>
  );
};
