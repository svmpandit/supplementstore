import React from "react";
import { LogoSVG } from "./Logo";
import { Mail, Phone, MapPin, ExternalLink } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#1a1a1a] text-gray-300 border-t border-gray-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-3 gap-10">
        
        {/* About column */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="text-white">
              <LogoSVG className="h-12 w-12" />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-extrabold tracking-tight text-brand-red leading-none">{siteConfig.brandWord1}</span>
              <span className="text-sm font-black tracking-tight text-white leading-none">{siteConfig.brandWord2}</span>
            </div>
          </div>
          <p className="text-sm text-gray-400 max-w-sm leading-relaxed mt-2">
            Premium Sports Nutrition & Authentic Health Supplements distributor. Bringing quality fitness products that support your strength and wellness goals since {siteConfig.inceptionYear}.
          </p>
        </div>

        {/* Links Column */}
        <div className="flex flex-col gap-4">
          <h3 className="text-white font-extrabold text-base tracking-wider uppercase">Useful Links</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>
              <Link href="/products" className="hover:text-brand-red transition-colors">Browse Products</Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-brand-red transition-colors">Our Brand Story</Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-brand-red transition-colors">Get Support / Contact Us</Link>
            </li>
            <li>
              <Link href="/orders" className="hover:text-brand-red transition-colors">Order Tracking</Link>
            </li>
          </ul>
        </div>

        {/* Contact info column */}
        <div className="flex flex-col gap-4">
          <h3 className="text-white font-extrabold text-base tracking-wider uppercase">Contact Details</h3>
          <div className="space-y-3.5 text-sm text-gray-400">
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-brand-red shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-gray-200">{siteConfig.fullAddress}</p>
                <p className="text-xs">{siteConfig.stateAddress}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-brand-red shrink-0" />
              <div>
                <p className="font-bold text-gray-200">WhatsApp / Call</p>
                <p className="text-xs">{siteConfig.phones.join(", ")}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-brand-red shrink-0" />
              <div>
                <p className="font-bold text-gray-200">Support Email</p>
                <p className="text-xs">{siteConfig.emails[0]}</p>
              </div>
            </div>

            <a 
              href={siteConfig.googleMapsLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-brand-red hover:underline mt-1 font-bold"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View Location on Google Maps
            </a>
          </div>
        </div>

      </div>

      <div className="mx-auto max-w-7xl border-t border-gray-800 mt-10 pt-6 text-center text-xs text-gray-500 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
        <div className="flex gap-4">
          <Link href="/admin/login" className="hover:text-brand-red">Admin Portal</Link>
          <span>|</span>
          <span className="text-gray-600">Authentic Supplement Seal Guaranteed</span>
        </div>
      </div>
    </footer>
  );
};
