"use client";

import React, { useRef, useState, useEffect } from "react";
import { Search, LayoutGrid } from "lucide-react";
import { 
  ProteinTubIcon, 
  CreatineTubIcon, 
  BcaaShakerIcon, 
  OatsBowlIcon, 
  VitaminBottleIcon 
} from "@/components/common/CustomIcons";

export type CategoryTab = "All" | "Protein" | "Oats" | "Creatine" | "BCAA" | "Vitamins" | "Energy" | "Accessories";

interface CategoryBarProps {
  activeCategory: CategoryTab;
  onCategoryChange: (category: CategoryTab) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export const CategoryBar: React.FC<CategoryBarProps> = ({
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  // Categories with their custom styles to mimic the screenshot
  const categories: { id: CategoryTab; label: string; bgClass: string; textClass: string; icon: React.ComponentType<any> }[] = [
    { id: "All", label: "All Products", bgClass: "bg-white border-gray-200", textClass: "text-gray-700 font-bold text-xs sm:text-sm", icon: LayoutGrid },
    { id: "Protein", label: "Protein Powder", bgClass: "bg-white border-purple-100", textClass: "text-purple-700 font-bold text-xs sm:text-sm", icon: ProteinTubIcon },
    { id: "Oats", label: "Healthy Oats", bgClass: "bg-white border-green-100", textClass: "text-green-800 font-bold text-xs sm:text-sm", icon: OatsBowlIcon },
    { id: "Creatine", label: "Creatine", bgClass: "bg-white border-blue-100", textClass: "text-blue-700 font-bold text-xs sm:text-sm", icon: CreatineTubIcon },
    { id: "BCAA", label: "BCAA & EAAs", bgClass: "bg-white border-yellow-100", textClass: "text-yellow-800 font-bold text-xs sm:text-sm", icon: BcaaShakerIcon },
    { id: "Vitamins", label: "Multivitamins", bgClass: "bg-white border-red-100", textClass: "text-red-700 font-bold text-xs sm:text-sm", icon: VitaminBottleIcon },
  ];

  const handleScroll = () => {
    if (scrollRef.current) {
      setIsScrolled(scrollRef.current.scrollLeft > 20);
    }
  };

  return (
    <div className="w-full relative bg-[#eadaf6] py-4 rounded-b-3xl shadow-sm mb-8 overflow-hidden">
      {/* Category Pills Slider */}
      <div className="relative">
        {/* Left Gradient Fade */}
        {isScrolled && (
          <div className="absolute top-0 left-0 bottom-0 w-8 bg-gradient-to-r from-[#eadaf6] to-transparent z-10 pointer-events-none" />
        )}

        <div 
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex overflow-x-auto gap-3 px-4 pb-4 pt-2 scrollbar-hide snap-x"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {categories.map((cat) => {
            const IconComponent = cat.icon;
            const isTabActive = activeCategory === cat.id;
            const colorClass = cat.textClass.split(" ").find(c => c.startsWith("text-")) || "text-gray-700";
            return (
              <button
                key={cat.id}
                onClick={() => onCategoryChange(cat.id)}
                className={`flex-shrink-0 snap-start h-11 px-4 rounded-xl flex items-center justify-center gap-2 border transition-all duration-200 shadow-sm
                  ${isTabActive 
                    ? 'ring-2 ring-brand-red border-brand-red shadow-md z-10 bg-white scale-102' 
                    : `${cat.bgClass} hover:shadow-md hover:-translate-y-0.5`
                  }`}
              >
                <IconComponent className={`h-4 w-4 stroke-[2] ${isTabActive ? 'text-brand-red' : colorClass}`} />
                <span className={`whitespace-nowrap font-bold text-xs sm:text-sm ${isTabActive ? 'text-brand-red font-extrabold' : cat.textClass}`}>
                  {cat.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-4">
        <div className="relative max-w-full">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-800 stroke-[2.5]" />
          </div>
          <input
            type="text"
            className="block w-full pl-12 pr-4 py-3.5 bg-white border-none rounded-2xl text-gray-800 placeholder-gray-500 font-medium focus:ring-2 focus:ring-brand-red shadow-sm text-base sm:text-lg"
            placeholder='Search for "Protein"'
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
      `}} />
    </div>
  );
};
