"use client";

import React from "react";
import { useCart } from "@/context/CartContext";
import { Product } from "@/types/product";
import { Sparkles, ShoppingCart } from "lucide-react";

interface HeroShowcaseProps {
  product: Product;
  onCartToggle: () => void;
}

export const HeroShowcase: React.FC<HeroShowcaseProps> = ({ product, onCartToggle }) => {
  const { addToCart } = useCart();

  const handleBuyNow = () => {
    addToCart(product, 1);
    onCartToggle();
  };

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#e3f2fd] via-[#f3f9fe] to-[#fafafa] py-12 md:py-20 px-4 sm:px-6 lg:px-8">
      {/* Cloud-like background highlights */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-72 h-72 bg-white/40 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-sky-200/20 blur-3xl rounded-full pointer-events-none" />

      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
        
        {/* Specifications List (Moves to top on mobile for better layout matching screenshot) */}
        <div className="order-2 lg:order-3 lg:col-span-3 space-y-4">
          <div className="bg-white/80 backdrop-blur-md border border-white p-5 rounded-2xl shadow-lg space-y-4 max-w-xs mx-auto lg:mx-0">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100 pb-2">Product Specs</h3>
            
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Ingredients</p>
              <p className="text-xs font-extrabold text-gray-800">Premium Protein Blend</p>
            </div>

            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Material Origin</p>
              <p className="text-xs font-extrabold text-gray-800">100% Imported Quality</p>
            </div>

            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Flavor Options</p>
              <p className="text-xs font-extrabold text-gray-800">Double Chocolate / Vanilla</p>
            </div>

            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Net Volume</p>
              <p className="text-xs font-extrabold text-gray-800">1 kg (2.2 lbs)</p>
            </div>

            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Est. Delivery</p>
              <p className="text-xs font-extrabold text-brand-red">Ships in 4-5 days</p>
            </div>
          </div>
        </div>

        {/* Product Image Panel */}
        <div className="order-1 lg:order-2 lg:col-span-5 flex justify-center group">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
            {/* Soft shadow backdrop */}
            <div className="absolute bottom-4 w-4/5 h-8 bg-black/10 blur-xl rounded-full" />
            <img 
              src={product.image} 
              alt={product.name}
              className="relative z-10 w-full h-full object-contain filter drop-shadow-[0_15px_15px_rgba(0,0,0,0.15)]"
            />
          </div>
        </div>

        {/* Text descriptions and CTA */}
        <div className="order-3 lg:order-1 lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left space-y-5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-peach border border-brand-peach-dark text-brand-red text-xs font-extrabold">
            <Sparkles className="h-3.5 w-3.5" />
            Featured Nutrition
          </div>
          
          <div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-800 leading-tight">
              {product.name}
            </h1>
            <p className="text-sm md:text-base text-gray-500 font-medium leading-relaxed mt-3 max-w-md">
              {product.description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 pt-3 w-full sm:w-auto">
            <span className="text-3xl sm:text-4xl font-black text-gray-900 leading-none">
              ₹{product.price.toFixed(0)}
            </span>
            <button 
              onClick={handleBuyNow}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 bg-brand-red hover:bg-brand-red-dark text-white font-black text-base sm:text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95 cursor-pointer"
            >
              <ShoppingCart className="h-5 w-5" />
              Buy Now
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
