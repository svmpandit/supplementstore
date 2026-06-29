import React from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site";

export const LogoSVG: React.FC<{ className?: string }> = ({ className = "h-12 w-12" }) => {
  return (
    <div className={`relative shrink-0 select-none ${className}`}>
      <Image
        src="/logo.png"
        alt={`${siteConfig.name} Logo`}
        width={100}
        height={100}
        className="w-full h-full object-contain"
        priority
      />
    </div>
  );
};
