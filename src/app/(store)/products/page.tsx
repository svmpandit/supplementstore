"use client";

import React, { useState, useEffect, use } from "react";
import { Product, Category } from "@/types/product";
import { getAllProducts } from "@/lib/productService";
import { CategoryBar, CategoryTab } from "@/components/product/CategoryBar";
import { useCart } from "@/context/CartContext";
import { ShoppingCart, Star, ArrowUpDown } from "lucide-react";
import Link from "next/link";

type SortOption = "recommended" | "price-asc" | "price-desc" | "rating-desc";

export default function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const resolvedSearchParams = use(searchParams);
  
  // Read initial values from query parameters (URL)
  const initialCategory = (resolvedSearchParams.category as CategoryTab) || "All";
  const initialSearch = (resolvedSearchParams.search as string) || "";

  const [products, setProducts] = useState<Product[]>([]);
  const [activeCategory, setActiveCategory] = useState<CategoryTab>(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [sortBy, setSortBy] = useState<SortOption>("recommended");
  const { addToCart, setIsCartOpen } = useCart();

  // Load products
  useEffect(() => {
    async function loadData() {
      const allProds = await getAllProducts();
      setProducts(allProds);
    }
    loadData();
  }, []);

  // Update states if query parameters change (e.g. user clicked category card on homepage)
  useEffect(() => {
    if (resolvedSearchParams.category) {
      setActiveCategory(resolvedSearchParams.category as CategoryTab);
    }
    if (resolvedSearchParams.search) {
      setSearchQuery(resolvedSearchParams.search as string);
    }
  }, [resolvedSearchParams]);

  // Filtering Logic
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

  // Sorting Logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-asc") {
      return a.price - b.price;
    }
    if (sortBy === "price-desc") {
      return b.price - a.price;
    }
    if (sortBy === "rating-desc") {
      return (b.rating || 0) - (a.rating || 0);
    }
    // "recommended" (default ordering)
    return 0;
  });

  const handleBuyNow = (e: React.MouseEvent, product: Product) => {
    e.preventDefault();
    addToCart(product, 1);
    setIsCartOpen(true);
  };

  return (
    <div className="pb-16 bg-[#fafafa]">
      
      {/* Category Pills & Search Bar (Zepto / Quick Commerce inspired theme) */}
      <CategoryBar 
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb & Filter Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-gray-200">
          <div>
            <div className="text-xs font-bold text-gray-400 mb-1">
              <Link href="/" className="hover:text-brand-red">Home</Link>
              <span className="mx-2">/</span>
              <span className="text-gray-600">Products</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-800 tracking-tight">
              {searchQuery 
                ? `Results for "${searchQuery}"`
                : activeCategory === "All" 
                  ? "All Supplements" 
                  : `${activeCategory}`}
            </h1>
          </div>

          {/* Sorting Dropdown */}
          <div className="flex items-center gap-2 self-end sm:self-auto">
            <ArrowUpDown className="h-4 w-4 text-gray-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="px-3.5 py-2 border border-gray-200 rounded-xl bg-white text-sm font-extrabold text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all cursor-pointer"
            >
              <option value="recommended">Sort: Recommended</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating-desc">Customer Rating</option>
            </select>
          </div>
        </div>

        {/* Count details */}
        <p className="text-xs font-bold text-gray-400 mt-4 mb-6">
          Showing {sortedProducts.length} items
        </p>

        {sortedProducts.length === 0 ? (
          <div className="py-20 text-center flex flex-col items-center justify-center bg-white rounded-3xl border border-gray-100 shadow-sm">
            <span className="text-5xl mb-4">🥫</span>
            <h3 className="text-xl font-black text-gray-700">No supplements found</h3>
            <p className="text-gray-400 text-sm mt-1">Try resetting your filters or search keywords.</p>
            <button 
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All");
                setSortBy("recommended");
              }}
              className="mt-6 px-6 py-2.5 bg-brand-red text-white font-black rounded-xl shadow-sm hover:bg-brand-red-dark transition-colors"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {sortedProducts.map((prod) => (
              <div 
                key={prod.id} 
                className="flex flex-col justify-between p-3 sm:p-4 bg-white border border-gray-150 rounded-2xl transition-all duration-350 hover:shadow-xl hover:border-gray-300 group relative"
              >
                {/* Product Detail Link Wrapper (wraps image and info, button is outside) */}
                <Link href={`/products/${prod.id}`} className="block cursor-pointer flex-grow">
                  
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
                        <span className="text-xs font-black text-gray-650">{prod.rating}</span>
                        <span className="text-[10px] text-gray-400 font-bold">({prod.reviewCount || 0})</span>
                      </div>
                    )}
                  </div>
                </Link>

                {/* Price and Add to Cart Section */}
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
        )}

      </div>
    </div>
  );
}
