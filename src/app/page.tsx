"use client";

import React, { useState, useEffect } from "react";
import { Header } from "@/components/common/Header";
import { SidebarMenu } from "@/components/common/SidebarMenu";
import { CartDrawer } from "@/components/common/CartDrawer";
import { HeroShowcase } from "@/components/product/HeroShowcase";
import { ProductList } from "@/components/product/ProductList";
import { AboutSection } from "@/components/common/AboutSection";
import { ContactSection } from "@/components/common/ContactSection";
import { Footer } from "@/components/common/Footer";
import { getAllProducts } from "@/lib/productService";
import { Product } from "@/types/product";
import { ArrowUp } from "lucide-react";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [featuredProduct, setFeaturedProduct] = useState<Product | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Load products
  useEffect(() => {
    async function loadData() {
      const allProds = await getAllProducts();
      setProducts(allProds);
      // Find Muscle Mass Gainer as featured, otherwise default to first
      const featured = allProds.find(p => p.id === "gainer-01") || allProds[0] || null;
      setFeaturedProduct(featured);
    }
    loadData();
  }, []);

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

      <main className="flex-grow">
        {/* Hero Product Showroom */}
        {featuredProduct && (
          <HeroShowcase 
            product={featuredProduct} 
            onCartToggle={() => setIsCartOpen(true)} 
          />
        )}

        {/* Product Catalog Grid */}
        <ProductList 
          products={products} 
          onCartToggle={() => setIsCartOpen(true)} 
        />

        {/* About & Quality Assurance */}
        <AboutSection />

        {/* Contact Us Form */}
        <ContactSection />
      </main>

      {/* Footer Details */}
      <Footer />

      {/* Floating Back-To-Top Button (Red circular, bottom-left per screenshots) */}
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
