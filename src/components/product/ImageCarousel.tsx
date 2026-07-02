"use client";

import React, { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, BadgeCheck, Flame, Award, Wheat, Globe } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";

interface Slide {
  id: number;
  image: string;
  title: string;
  highlight: string;
  subtitle: string;
  buttonText: string;
  buttonLink: string;
}

const getHighlightIcon = (highlight: string) => {
  const text = highlight.toLowerCase();
  if (text.includes("genuine")) {
    return <BadgeCheck className="h-3.5 w-3.5 fill-white/20 text-white" />;
  }
  if (text.includes("selling") || text.includes("hot")) {
    return <Flame className="h-3.5 w-3.5 fill-amber-400 stroke-amber-400" />;
  }
  if (text.includes("protein")) {
    return <Award className="h-3.5 w-3.5 fill-amber-400 stroke-amber-400" />;
  }
  if (text.includes("breakfast") || text.includes("healthy")) {
    return <Wheat className="h-3.5 w-3.5 text-white" />;
  }
  if (text.includes("import")) {
    return <Globe className="h-3.5 w-3.5 text-white" />;
  }
  return <BadgeCheck className="h-3.5 w-3.5 text-white" />;
};

const DEFAULT_SLIDES = (): Slide[] => [
  {
    id: 1,
    image: "/carousel-1.jpg",
    title: "AUTHENTIC HEALTH SUPPLEMENTS",
    highlight: "100% Genuine",
    subtitle: `${siteConfig.city}'s premier destination for verified fitness nutrition & imports.`,
    buttonText: "Browse Supplements",
    buttonLink: "/#products-section"
  },
  {
    id: 2,
    image: "/carousel-2.jpg",
    title: "WELLCORE MICRONISED CREATINE",
    highlight: "Hot Selling",
    subtitle: "Build ultimate strength & power with 100% pure micronized creatine.",
    buttonText: "Shop Creatine",
    buttonLink: "/#products-section"
  },
  {
    id: 3,
    image: "/carousel-3.jpg",
    title: "MUSCLEBLAZE BIOZYME WHEY",
    highlight: "Premium Proteins",
    subtitle: "Clinically tested for 50% higher protein absorption & quick recovery.",
    buttonText: "Shop Proteins",
    buttonLink: "/#products-section"
  },
  {
    id: 4,
    image: "/carousel-4.jpg",
    title: "ALPINO HIGH PROTEIN SUPER OATS",
    highlight: "Healthy Breakfast",
    subtitle: "Start your morning with delicious chocolate oats packed with protein.",
    buttonText: "Shop Oats",
    buttonLink: "/#products-section"
  },
  {
    id: 5,
    image: "/carousel-5.jpg",
    title: "TOP INTERNATIONAL BRANDS",
    highlight: "Direct Imports Only",
    subtitle: "Authentic whey proteins, BCAAs, gainers & daily multivitamins.",
    buttonText: "Explore Brands",
    buttonLink: "/#products-section"
  }
];

export const ImageCarousel: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const autoplayRef = useRef<NodeJS.Timeout | null>(null);

  const slides = DEFAULT_SLIDES();
  const length = slides.length;

  const startAutoplay = () => {
    stopAutoplay();
    autoplayRef.current = setInterval(() => {
      setCurrent((prev) => (prev === length - 1 ? 0 : prev + 1));
    }, 5000);
  };

  const stopAutoplay = () => {
    if (autoplayRef.current) {
      clearInterval(autoplayRef.current);
    }
  };

  useEffect(() => {
    startAutoplay();
    return () => stopAutoplay();
  }, []);

  const nextSlide = () => {
    stopAutoplay();
    setCurrent((prev) => (prev === length - 1 ? 0 : prev + 1));
    startAutoplay();
  };

  const prevSlide = () => {
    stopAutoplay();
    setCurrent((prev) => (prev === 0 ? length - 1 : prev - 1));
    startAutoplay();
  };

  const setSlide = (index: number) => {
    stopAutoplay();
    setCurrent(index);
    startAutoplay();
  };

  // Touch Swipe Handlers for Mobile Devices
  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    stopAutoplay();
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    
    if (isLeftSwipe) {
      nextSlide();
    } else if (isRightSwipe) {
      prevSlide();
    } else {
      startAutoplay();
    }
  };

  return (
    <div 
      className="relative w-full overflow-hidden bg-gray-950 select-none h-[300px] sm:h-[400px] md:h-[480px] lg:h-[540px] group"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onMouseEnter={stopAutoplay}
      onMouseLeave={startAutoplay}
    >
      {/* Slides Container */}
      <div 
        className="flex h-full transition-transform duration-500 ease-out w-full"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide) => (
          <div 
            key={slide.id}
            className="relative h-full w-full flex-shrink-0"
          >
            {/* Background Image with Dark Overlay */}
            <div className="absolute inset-0 bg-black/55 z-10" />
            <img 
              src={slide.image} 
              alt={slide.title}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />

            {/* Slide Content Overlay */}
            <div className="absolute inset-0 z-20 flex items-center">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center text-center space-y-4 md:space-y-6">
                
                {/* Highlight Tag */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-red text-white text-[10px] sm:text-xs font-black uppercase tracking-widest shadow-md">
                  {getHighlightIcon(slide.highlight)}
                  {slide.highlight}
                </div>

                {/* Main Heading */}
                <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight max-w-3xl drop-shadow-md">
                  {slide.title}
                </h1>

                {/* Description */}
                <p className="text-xs sm:text-base md:text-lg text-gray-200 font-medium max-w-xl leading-relaxed drop-shadow-sm">
                  {slide.subtitle}
                </p>

                {/* Action CTA Button */}
                <div className="pt-2">
                  <Link 
                    href={slide.buttonLink}
                    className="inline-flex items-center justify-center px-6 py-3 sm:px-8 sm:py-3.5 bg-brand-red hover:bg-brand-red-dark text-white font-black text-xs sm:text-sm rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform active:scale-95 cursor-pointer"
                  >
                    {slide.buttonText}
                  </Link>
                </div>

              </div>
            </div>

          </div>
        ))}
      </div>

      {/* Manual Navigation Arrows (Desktop only, hover) */}
      <button 
        onClick={prevSlide}
        className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-30 h-12 w-12 rounded-full bg-black/45 border border-white/10 text-white items-center justify-center hover:bg-brand-red hover:scale-105 transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="h-6 w-6 stroke-[3]" />
      </button>
      
      <button 
        onClick={nextSlide}
        className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-30 h-12 w-12 rounded-full bg-black/45 border border-white/10 text-white items-center justify-center hover:bg-brand-red hover:scale-105 transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
        aria-label="Next Slide"
      >
        <ChevronRight className="h-6 w-6 stroke-[3]" />
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-2.5">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setSlide(idx)}
            className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer
              ${current === idx 
                ? 'w-7 bg-brand-red' 
                : 'w-2.5 bg-white/45 hover:bg-white/70'
              }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

    </div>
  );
};
