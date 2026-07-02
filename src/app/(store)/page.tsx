"use client";

import React, { useState, useEffect } from "react";
import { ImageCarousel } from "@/components/product/ImageCarousel";
import { SaleSection } from "@/components/product/SaleSection";
import { ProductList } from "@/components/product/ProductList";
import { AboutSection } from "@/components/common/AboutSection";
import { ContactSection } from "@/components/common/ContactSection";
import { getAllProducts } from "@/lib/productService";
import { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";
import Link from "next/link";
import { ArrowRight, LayoutGrid } from "lucide-react";
import { 
  ProteinTubIcon, 
  CreatineTubIcon, 
  BcaaShakerIcon, 
  OatsBowlIcon, 
  VitaminBottleIcon 
} from "@/components/common/CustomIcons";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const { setIsCartOpen } = useCart();

  // Load products
  useEffect(() => {
    async function loadData() {
      const allProds = await getAllProducts();
      setProducts(allProds);
    }
    loadData();
  }, []);

  // Defined categories for the homepage category pills
  const categoriesList = [
    { name: "Protein", label: "Whey Proteins", bg: "bg-purple-50 hover:bg-purple-100 border-purple-100 text-purple-700", icon: ProteinTubIcon },
    { name: "Creatine", label: "Creatine", bg: "bg-blue-50 hover:bg-blue-100 border-blue-100 text-blue-700", icon: CreatineTubIcon },
    { name: "BCAA", label: "BCAAs & Amino", bg: "bg-yellow-50 hover:bg-yellow-100 border-yellow-100 text-yellow-800", icon: BcaaShakerIcon },
    { name: "Oats", label: "Healthy Oats", bg: "bg-green-50 hover:bg-green-100 border-green-100 text-green-800", icon: OatsBowlIcon },
    { name: "Vitamins", label: "Multivitamins", bg: "bg-red-50 hover:bg-red-100 border-red-100 text-red-700", icon: VitaminBottleIcon },
  ];

  return (
    <div className="space-y-4">
      {/* Image Carousel Hero */}
      <ImageCarousel />

      {/* Category Grid Section */}
      <section className="py-12 bg-white px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-gray-800 tracking-tight flex items-center gap-2">
                <LayoutGrid className="h-6 w-6 text-brand-red animate-pulse" />
                Shop by Category
              </h2>
              <p className="text-gray-500 text-sm font-medium mt-1">Select a category to browse our premium products</p>
            </div>
            <Link 
              href="/products" 
              className="inline-flex items-center gap-1.5 text-sm font-black text-brand-red hover:underline group"
            >
              View All Products
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {categoriesList.map((cat) => {
              const IconComponent = cat.icon;
              const count = products.filter((p) => p.category === cat.name).length;
              const countText = `${count} item${count !== 1 ? "s" : ""}`;
              return (
                <Link 
                  key={cat.name}
                  href={`/products?category=${cat.name}`}
                  className={`p-6 rounded-3xl border text-center flex flex-col items-center justify-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group ${cat.bg}`}
                >
                  <div className="p-3.5 rounded-2xl bg-white/90 backdrop-blur-sm mb-3.5 shadow-sm border border-black/5 group-hover:scale-110 transition-all duration-300">
                    <IconComponent className="h-8 w-8 stroke-[1.75]" />
                  </div>
                  <span className="font-extrabold text-sm block mb-0.5">{cat.label}</span>
                  <span className="text-[10px] font-bold opacity-60 uppercase tracking-wider">{countText}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Hot Flash Sale Section */}
      <SaleSection 
        products={products}
        onCartToggle={() => setIsCartOpen(true)}
      />

      {/* Product Catalog Grid (Shows subset on home) */}
      <ProductList 
        products={products} 
        onCartToggle={() => setIsCartOpen(true)} 
      />

      {/* About & Quality Assurance */}
      <div className="relative">
        <AboutSection />
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <Link 
            href="/about" 
            className="px-6 py-3 bg-white border border-gray-200 hover:bg-gray-50 text-gray-800 text-sm font-bold rounded-xl shadow-md transition-all inline-block"
          >
            Learn More About Us
          </Link>
        </div>
      </div>

      {/* Contact Us Form */}
      <div className="relative">
        <ContactSection />
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <Link 
            href="/contact" 
            className="px-6 py-3 bg-white border border-gray-200 hover:bg-gray-50 text-gray-800 text-sm font-bold rounded-xl shadow-md transition-all inline-block"
          >
            Get Help & FAQ
          </Link>
        </div>
      </div>
    </div>
  );
}
