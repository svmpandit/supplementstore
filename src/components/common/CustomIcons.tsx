import React from "react";

// Custom SVG Icon for Protein Powder (Protein Tub with a small Dumbbell detail)
export const ProteinTubIcon = React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>((props, ref) => (
  <svg
    ref={ref}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {/* Lid of the jar */}
    <rect x="7" y="2" width="10" height="3" rx="0.5" fill="currentColor" fillOpacity="0.1" />
    {/* Body of the jar */}
    <path d="M5 6.5A1.5 1.5 0 0 1 6.5 5h11A1.5 1.5 0 0 1 19 6.5v12.5a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V6.5z" />
    {/* Label on the jar */}
    <rect x="7" y="9" width="10" height="7" rx="1" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1" />
    {/* Dumbbell details on label */}
    <circle cx="10" cy="12.5" r="0.75" fill="currentColor" />
    <circle cx="14" cy="12.5" r="0.75" fill="currentColor" />
    <line x1="10" y1="12.5" x2="14" y2="12.5" stroke="currentColor" strokeWidth="1.5" />
    <line x1="9.5" y1="11.5" x2="9.5" y2="13.5" stroke="currentColor" strokeWidth="1.5" />
    <line x1="14.5" y1="11.5" x2="14.5" y2="13.5" stroke="currentColor" strokeWidth="1.5" />
  </svg>
));
ProteinTubIcon.displayName = "ProteinTubIcon";

// Custom SVG Icon for Creatine (Creatine Tub with a prominent Lightning Bolt detail)
export const CreatineTubIcon = React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>((props, ref) => (
  <svg
    ref={ref}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {/* Lid of the jar */}
    <rect x="7" y="2" width="10" height="3" rx="0.5" fill="currentColor" fillOpacity="0.1" />
    {/* Body of the jar */}
    <path d="M5 6.5A1.5 1.5 0 0 1 6.5 5h11A1.5 1.5 0 0 1 19 6.5v12.5a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V6.5z" />
    {/* Label on the jar */}
    <rect x="7" y="9" width="10" height="7" rx="1" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1" />
    {/* Lightning Bolt inside the label */}
    <path d="M12.5 10l-2.2 2.8h2.9l-1.7 2.7" fill="currentColor" stroke="currentColor" strokeWidth="0.5" />
  </svg>
));
CreatineTubIcon.displayName = "CreatineTubIcon";

// Custom SVG Icon for BCAA (Tapered Shaker Bottle with measurement lines)
export const BcaaShakerIcon = React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>((props, ref) => (
  <svg
    ref={ref}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {/* Shaker cup cap/lid */}
    <path d="M10 2h4v2h-4z" fill="currentColor" fillOpacity="0.1" />
    <path d="M7 4h10v2.5H7z" />
    {/* Shaker body - tapered */}
    <path d="M7.5 6.5l1.3 13.5a2 2 0 0 0 2 1.8h4.4a2 2 0 0 0 2-1.8l1.3-13.5" />
    {/* Measurement lines on the side */}
    <line x1="12" y1="10" x2="15" y2="10" stroke="currentColor" strokeWidth="1.5" />
    <line x1="12" y1="13" x2="14" y2="13" stroke="currentColor" strokeWidth="1.5" />
    <line x1="12" y1="16" x2="15" y2="16" stroke="currentColor" strokeWidth="1.5" />
  </svg>
));
BcaaShakerIcon.displayName = "BcaaShakerIcon";

// Custom SVG Icon for Oats (Bowl of oatmeal/cereal with spoon)
export const OatsBowlIcon = React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>((props, ref) => (
  <svg
    ref={ref}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {/* Cereal/oats content/lines on top */}
    <path d="M5 8.5c1.2-1.2 2.5 0 3.7-.8c1.2 .8 2.5-1.2 3.7 0c1.2-1.2 2.5 0 3.7-.8" />
    {/* Spoon */}
    <path d="M16 6.5l3.5-3.5c.5-.5 1.2-.5 1.7 0s.5 1.2 0 1.7L17.7 8.2" />
    {/* Bowl outline */}
    <path d="M3 9c0 5 4 9 9 9h0c5 0 9-4 9-9v-1.5H3V9z" fill="currentColor" fillOpacity="0.1" />
    {/* Rim of the bowl */}
    <path d="M2.5 7.5h19v1.5h-19z" fill="currentColor" />
  </svg>
));
OatsBowlIcon.displayName = "OatsBowlIcon";

// Custom SVG Icon for Vitamins (Medicine/supplement bottle with pill cross label)
export const VitaminBottleIcon = React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>((props, ref) => (
  <svg
    ref={ref}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {/* Cap */}
    <rect x="8.5" y="2" width="7" height="3" rx="0.5" fill="currentColor" fillOpacity="0.2" />
    {/* Bottle neck */}
    <path d="M7.5 5h9v2h-9z" />
    {/* Bottle body */}
    <path d="M6 7v11a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V7" />
    {/* Cross/plus sign on label */}
    <rect x="8" y="10" width="8" height="7" rx="1" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1" />
    <path d="M12 11.5v4M10 13.5h4" strokeWidth="2" />
  </svg>
));
VitaminBottleIcon.displayName = "VitaminBottleIcon";
