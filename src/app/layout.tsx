import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

import { siteConfig } from "@/config/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${siteConfig.name} | Premium Sports Nutrition & Authentic Supplements`,
  description: `Authentic fitness supplements store in ${siteConfig.city}, ${siteConfig.stateAddress.split(" -")[0]}. Quality whey proteins, gainers, BCAAs, multivitamins, and accessories with nationwide delivery.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#fafafa] text-[#1a1a1a]">
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
