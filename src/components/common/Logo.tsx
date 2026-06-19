import React from "react";

export const LogoSVG: React.FC<{ className?: string }> = ({ className = "h-12 w-12" }) => {
  return (
    <svg 
      viewBox="0 0 100 100" 
      className={className}
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer circular borders */}
      <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
      <circle cx="50" cy="50" r="39" stroke="currentColor" strokeWidth="1" />
      
      {/* Gym barbell illustration */}
      <line x1="22" y1="50" x2="78" y2="50" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <rect x="25" y="42" width="6" height="16" rx="1.5" fill="currentColor" />
      <rect x="18" y="40" width="5" height="20" rx="1.5" fill="currentColor" />
      <rect x="69" y="42" width="6" height="16" rx="1.5" fill="currentColor" />
      <rect x="77" y="40" width="5" height="20" rx="1.5" fill="currentColor" />
      
      {/* Flexing bodybuilder silhouette */}
      <path 
        d="M 50,33 
           C 51.5,33 53,34.5 53,36 
           C 53,37.5 51.5,39 50,39 
           C 48.5,39 47,37.5 47,36 
           C 47,34.5 48.5,33 50,33 Z 
           M 43,45
           C 43,43 45,41.5 47.5,41
           C 49,40.8 51,40.8 52.5,41
           C 55,41.5 57,43 57,45
           L 55,56
           C 55,58 53.5,60 50,60
           C 46.5,60 45,58 45,56 Z
           M 43,45
           C 40,43 37,42 35,42
           C 33,42 32,43 32.5,45
           C 33,47 35.5,47.5 37.5,47
           C 39,46.5 41,47.5 42,49.5
           L 44.5,55
           L 41,56
           M 57,45
           C 60,43 63,42 65,42
           C 67,42 68,43 67.5,45
           C 67,47 64.5,47.5 62.5,47
           C 61,46.5 59,47.5 58,49.5
           L 55.5,55
           L 59,56"
        fill="currentColor" 
        stroke="currentColor" 
        strokeWidth="1.5" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
      
      {/* Circular text track - simplified curved details */}
      <path id="textPathTop" d="M 18,50 A 32,32 0 0,1 82,50" fill="none" />
      <path id="textPathBottom" d="M 82,50 A 32,32 0 0,1 18,50" fill="none" />
      
      <text fill="currentColor" fontSize="6.5" fontWeight="bold" letterSpacing="0.8">
        <textPath href="#textPathTop" startOffset="50%" textAnchor="middle">
          SHREE SUPPLEMENT
        </textPath>
      </text>
      
      <text fill="currentColor" fontSize="6" fontWeight="bold" letterSpacing="0.5">
        <textPath href="#textPathBottom" startOffset="50%" textAnchor="middle">
          • ZONE SINCE 2008 •
        </textPath>
      </text>
    </svg>
  );
};
