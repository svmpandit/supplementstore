"use client";

import React, { useState, useEffect } from "react";
import { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";
import { ShoppingCart, Flame, Clock } from "lucide-react";
import Link from "next/link";

interface SaleSectionProps {
  products: Product[];
  onCartToggle: () => void;
}

export const SaleSection: React.FC<SaleSectionProps> = ({ products, onCartToggle }) => {
  const { addToCart } = useCart();
  
  // Filter products that are on sale (have a salePrice and onSale = true)
  const saleProducts = products.filter(p => p.onSale);

  // Timer logic: Ends in 2h 45m 12s, decrements dynamically
  const [timeLeft, setTimeLeft] = useState({ hours: 2, minutes: 45, seconds: 12 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          // Reset timer to keep the demo alive
          return { hours: 2, minutes: 45, seconds: 0 };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (val: number) => String(val).padStart(2, "0");

  const handleBuyNow = (e: React.MouseEvent, product: Product) => {
    e.preventDefault();
    addToCart(product, 1);
    onCartToggle();
  };

  if (saleProducts.length === 0) return null;

  return (
    <section id="sale-section" className="py-8 bg-gray-50 border-y border-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Sale Banner Card */}
        <div className="bg-gradient-to-r from-brand-red to-orange-500 rounded-3xl p-6 md:p-8 text-white shadow-xl relative overflow-hidden">
          {/* Decorative background blur shapes */}
          <div className="absolute right-0 top-0 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute left-1/3 bottom-0 w-48 h-48 bg-orange-600/30 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-black uppercase tracking-wider">
                <Flame className="h-4 w-4 fill-amber-400 stroke-amber-400 animate-bounce" />
                Limited Offer Zone
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight">
                Flash Sale - Up to 20% OFF!
              </h2>
              <p className="text-sm text-red-100 font-medium max-w-md leading-relaxed">
                Authentic supplements at direct-to-consumer prices. Certified genuine products, fast delivery!
              </p>
            </div>

            {/* Timer Block */}
            <div className="flex items-center gap-3 bg-black/25 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/10 shrink-0 self-start md:self-auto">
              <Clock className="h-5 w-5 text-amber-300 stroke-[2.5]" />
              <span className="text-xs sm:text-sm font-bold text-red-100 tracking-wider uppercase">Ends In:</span>
              <div className="flex items-center gap-1 text-base sm:text-lg font-black font-mono">
                <span className="bg-white text-brand-red px-2 py-0.5 rounded-lg shadow-sm">{formatTime(timeLeft.hours)}</span>
                <span>:</span>
                <span className="bg-white text-brand-red px-2 py-0.5 rounded-lg shadow-sm">{formatTime(timeLeft.minutes)}</span>
                <span>:</span>
                <span className="bg-white text-brand-red px-2 py-0.5 rounded-lg shadow-sm">{formatTime(timeLeft.seconds)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sale Products Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 mt-8">
          {saleProducts.map((prod) => {
            const savings = prod.salePrice ? prod.salePrice - prod.price : 0;
            const discountPercent = prod.salePrice ? Math.round((savings / prod.salePrice) * 100) : 0;

            return (
              <div 
                key={`sale-${prod.id}`}
                className="flex flex-col justify-between p-3 sm:p-4 bg-white border-2 border-red-50 hover:border-red-200 rounded-2xl transition-all duration-300 hover:shadow-xl group relative overflow-hidden"
              >
                {/* Discount Badge */}
                {discountPercent > 0 && (
                  <div className="absolute top-3 left-3 bg-brand-red text-white font-black text-[10px] sm:text-xs px-2.5 py-1 rounded-lg z-10 shadow-md transform -rotate-6">
                    {discountPercent}% OFF
                  </div>
                )}

                <Link href={`/products/${prod.id}`} className="block cursor-pointer">
                  {/* Product Image Frame */}
                  <div className="relative h-40 sm:h-48 w-full bg-red-50/10 rounded-xl overflow-hidden flex items-center justify-center p-2 mb-3">
                    <img 
                      src={prod.image} 
                      alt={prod.name}
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110 mix-blend-multiply"
                    />
                  </div>

                  <div className="space-y-1">
                    <span className="text-[9px] sm:text-[10px] font-black text-brand-red uppercase tracking-widest bg-red-50 px-2 py-0.5 rounded-md">
                      Save ₹{savings.toFixed(0)}
                    </span>
                    <h3 className="font-bold text-gray-800 text-sm sm:text-base leading-snug line-clamp-2 mt-1.5 group-hover:text-brand-red transition-colors duration-300">
                      {prod.name}
                    </h3>
                  </div>
                </Link>

                {/* Price and Action */}
                <div className="mt-3 pt-3 border-t border-gray-50 flex flex-col gap-2">
                  <div className="flex items-baseline gap-2">
                    <span className="text-base sm:text-lg font-black text-brand-red leading-none">
                      ₹{prod.price.toFixed(0)}
                    </span>
                    {prod.salePrice && (
                      <span className="text-[10px] sm:text-xs text-gray-400 line-through leading-none">
                        ₹{prod.salePrice.toFixed(0)}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={(e) => handleBuyNow(e, prod)}
                    className="w-full py-2.5 bg-brand-red text-white hover:bg-brand-red-dark text-xs sm:text-sm font-black rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-md active:scale-[0.98] cursor-pointer"
                    aria-label="Add to cart"
                  >
                    <ShoppingCart className="h-3.5 w-3.5" />
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
