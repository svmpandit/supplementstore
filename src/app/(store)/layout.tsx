"use client";

import React, { useState, useEffect } from "react";
import { Header } from "@/components/common/Header";
import { SidebarMenu } from "@/components/common/SidebarMenu";
import { CartDrawer } from "@/components/common/CartDrawer";
import { Footer } from "@/components/common/Footer";
import { useCart } from "@/context/CartContext";
import { ArrowUp } from "lucide-react";

export default function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isCartOpen, setIsCartOpen } = useCart();
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor scroll for back-to-top button visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header Navigation */}
      <Header 
        onMenuToggle={() => setIsMenuOpen(!isMenuOpen)} 
        onCartToggle={() => setIsCartOpen(!isCartOpen)} 
      />

      {/* Floating Cart & Navigation Drawers */}
      <SidebarMenu 
        isOpen={isMenuOpen} 
        onClose={() => setIsMenuOpen(false)} 
        onCartOpen={() => {
          setIsMenuOpen(false);
          setIsCartOpen(true);
        }}
      />
      
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer Details */}
      <Footer />

      {/* Floating Back-To-Top Button (Red circular, bottom-left per designs) */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 left-6 z-30 h-12 w-12 rounded-full bg-white border-2 border-brand-red text-brand-red flex items-center justify-center shadow-lg hover:bg-brand-peach transition-all duration-350 transform active:scale-95 ${
          showScrollTop ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0 pointer-events-none"
        }`}
        aria-label="Scroll to top"
      >
        <ArrowUp className="h-5 w-5 stroke-[3]" />
      </button>
    </div>
  );
}
