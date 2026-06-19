"use client";

import React, { useState } from "react";
import { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";
import { ShoppingCart, Star } from "lucide-react";
import { CategoryBar, CategoryTab } from "./CategoryBar";
import Link from "next/link";

interface ProductListProps {
  products: Product[];
  onCartToggle: () => void;
}

export const ProductList: React.FC<ProductListProps> = ({ products, onCartToggle }) => {
  const { addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState<CategoryTab>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  // Filter logic
  const filteredProducts = products.filter((prod) => {
    // Category match
    let categoryMatch = false;
    if (activeCategory === "All") {
      categoryMatch = true;
    } else if (activeCategory === "Protein") {
      categoryMatch = prod.category === "Protein" || prod.name.toLowerCase().includes("protein");
    } else if (activeCategory === "Oats") {
      categoryMatch = prod.category === "Accessories" && (prod.name.toLowerCase().includes("oats") || prod.description.toLowerCase().includes("oats"));
    } else if (activeCategory === "BCAA") {
      categoryMatch = prod.category === "BCAA" || prod.category === "Energy" || prod.name.toLowerCase().includes("bcaa");
    } else {
      categoryMatch = prod.category === activeCategory;
    }

    // Search query match
    const searchMatch = searchQuery.trim() === "" || 
      prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.description.toLowerCase().includes(searchQuery.toLowerCase());

    return categoryMatch && searchMatch;
  });

  const displayedProducts = showAll ? filteredProducts : filteredProducts.slice(0, 8); // Showing more items by default to look like a grocery store

  const handleBuyNow = (e: React.MouseEvent, product: Product) => {
    e.preventDefault();
    addToCart(product, 1);
    onCartToggle();
  };

  return (
    <section id="products-section" className="pb-16 bg-white">
      {/* Quick Commerce Category Bar */}
      <CategoryBar 
        activeCategory={activeCategory}
        onCategoryChange={(cat) => {
          setActiveCategory(cat);
          setShowAll(false);
        }}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-8">
        
        {/* Title details based on filter */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-black text-gray-800 tracking-tight">
            {searchQuery 
              ? `Search results for "${searchQuery}"`
              : activeCategory === "All" 
                ? "Recommended for You" 
                : `${activeCategory} Products`}
          </h2>
          <span className="text-sm font-bold text-gray-400">
            {filteredProducts.length} items
          </span>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center flex flex-col items-center justify-center bg-gray-50 rounded-3xl border border-gray-100">
            <span className="text-4xl mb-4">🛒</span>
            <h3 className="text-xl font-bold text-gray-700">No products found</h3>
            <p className="text-gray-500 mt-2">Try adjusting your category or search term.</p>
            <button 
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All");
              }}
              className="mt-6 px-6 py-2.5 bg-brand-red text-white font-bold rounded-xl shadow-sm hover:bg-brand-red-dark transition-colors"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <>
            {/* Products Grid - More compact for grocery app feel */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {displayedProducts.map((prod) => (
                <div 
                  key={prod.id} 
                  className="flex flex-col justify-between p-3 sm:p-4 bg-white border border-gray-100 rounded-2xl transition-all duration-350 hover:shadow-lg hover:border-gray-200 group relative"
                >
                  {/* Product Info */}
                  <Link href={`/products/${prod.id}`} className="block cursor-pointer">
                    {/* Product Image Frame */}
                    <div className="relative h-40 sm:h-48 w-full bg-[#fafafa] rounded-xl overflow-hidden flex items-center justify-center p-2 mb-3">
                      {prod.onSale && (
                        <span className="absolute top-2 left-2 px-1.5 py-0.5 bg-brand-red text-white text-[9px] font-black rounded uppercase tracking-wider z-10 shadow-sm">
                          Sale
                        </span>
                      )}
                      <img 
                        src={prod.image} 
                        alt={prod.name}
                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110 mix-blend-multiply"
                      />
                    </div>

                    <div className="space-y-1">
                      <h3 className="font-bold text-gray-800 text-sm sm:text-base leading-snug line-clamp-2 group-hover:text-brand-red transition-colors duration-300">
                        {prod.name}
                      </h3>
                      {prod.rating && (
                        <div className="flex items-center gap-1 mt-1">
                          <Star className="h-3 w-3 fill-yellow-400 stroke-yellow-400" />
                          <span className="text-xs font-bold text-gray-600">{prod.rating}</span>
                        </div>
                      )}
                    </div>
                  </Link>

                  {/* Price and Action */}
                  <div className="mt-3 pt-3 border-t border-gray-50 flex flex-col gap-2">
                    <div className="flex items-baseline gap-2">
                      <span className="text-base sm:text-lg font-black text-gray-900 leading-none">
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
                      className="w-full py-2.5 bg-brand-red text-white hover:bg-brand-red-dark text-xs sm:text-sm font-black rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-sm active:scale-[0.98] cursor-pointer"
                      aria-label="Add to cart"
                    >
                      <ShoppingCart className="h-3.5 w-3.5" />
                      <span>Add to Cart</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Explore all products toggle */}
            {filteredProducts.length > displayedProducts.length && (
              <div className="flex justify-center mt-10">
                <button
                  onClick={() => setShowAll(true)}
                  className="w-full sm:w-auto px-8 py-3.5 bg-white border border-gray-200 hover:bg-gray-50 hover:border-gray-300 text-gray-800 rounded-xl shadow-sm transition-all duration-300 font-bold text-sm"
                >
                  View All {filteredProducts.length} Products
                </button>
              </div>
            )}
          </>
        )}

      </div>
    </section>
  );
};
