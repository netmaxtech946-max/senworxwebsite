/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

interface LogoProps {
  className?: string;
  theme?: "dark" | "light"; // "dark" for dark text on white bg, "light" for light text on dark bg
  size?: "sm" | "md" | "lg";
}

export default function Logo({ className = "", theme = "dark", size = "md" }: LogoProps) {
  // Determine sizing classes
  const iconSizes = {
    sm: "w-7 h-7",
    md: "w-10 h-10",
    lg: "w-12 h-12",
  };

  const textSizes = {
    sm: "text-base",
    md: "text-xl",
    lg: "text-2xl",
  };

  const subtitleSizes = {
    sm: "text-[7px]",
    md: "text-[9px]",
    lg: "text-[10px]",
  };

  const isLight = theme === "light";

  return (
    <div className={`flex items-center gap-2 group ${className}`}>
      {/* 3D Isometric Factory Logo Icon */}
      <svg
        viewBox="0 0 120 120"
        className={`${iconSizes[size]} transition-transform duration-300 group-hover:scale-105`}
        fill="none"
        xmlns="http://www.w3.org/2007/svg"
      >
        {/* Left Side: Solid 3D Base Building Wall in Slate/Gray-Teal */}
        <polygon points="50,45 50,85 24,72 24,32" fill="#E2E8F0" /> {/* Base Left Front */}
        <polygon points="50,45 24,32 37,25 63,38" fill="#F1F5F9" /> {/* Base Left Top */}
        <polygon points="50,85 76,72 76,45 50,45" fill="#CBD5E1" /> {/* Base Right/Inner Wall */}

        {/* Industrial Sawtooth Roof details on Left base */}
        <polygon points="24,32 24,24 30,21 37,25" fill="#94A3B8" /> {/* Tooth 1 */}
        <polygon points="37,25 37,17 44,14 50,18" fill="#64748B" /> {/* Tooth 2 */}
        
        {/* Right side Stack & Chimneys climbing diagonally (Vibrant Teal gradients) */}
        {/* Each layer is built of isometric top, left, and right polygons to make perfect 3D blocks */}
        
        {/* Bottom Block Level 1 (Teal) */}
        <polygon points="50,85 64,78 64,58 50,65" fill="#0D9488" /> {/* Front Face */}
        <polygon points="64,78 78,71 78,51 64,58" fill="#0F766E" /> {/* Right Face */}
        <polygon points="50,65 64,58 78,51 64,58" fill="#2DD4BF" /> {/* Top Plate */}

        {/* Block Level 2 (Cyan/Teal) */}
        <polygon points="64,58 78,51 78,31 64,38" fill="#0D9488" /> {/* Front Face */}
        <polygon points="78,51 92,44 92,24 78,31" fill="#0F766E" /> {/* Right Face */}
        <polygon points="64,38 78,31 92,24 78,31" fill="#14B8A6" /> {/* Top Plate */}

        {/* Level 3: Vertical Main Smokeshaft Column (High Teal Accent) */}
        <polygon points="78,31 92,24 92,4 78,11" fill="#14B8A6" /> {/* Column Front */}
        <polygon points="92,24 106,17 106,-3 92,4" fill="#0F766E" /> {/* Column Right */}
        <polygon points="78,11 92,4 106,-3 92,4" fill="#2DD4BF" fillOpacity="0.9" /> {/* Column Top */}

        {/* Pixel Block accents to match the exact pattern */}
        <polygon points="64,38 71,34.5 71,48 64,51" fill="#0D9488" />
        <polygon points="71,34.5 78,31 78,44 71,48" fill="#115E59" />
        <polygon points="64,28 71,24.5 78,28 71,31.5" fill="#5EEAD4" />

        <polygon points="78,21 85,17.5 85,31 78,34.5" fill="#14B8A6" />
        <polygon points="85,17.5 92,14 92,27.5 85,31" fill="#0D9488" />
        <polygon points="78,11 85,7.5 92,11 85,14.5" fill="#2DD4BF" />
        
        {/* Soft shadow overlay */}
        <ellipse cx="65" cy="95" rx="35" ry="6" fill="#000000" fillOpacity="0.08" />
      </svg>

      {/* Brand Typography */}
      <div className="flex flex-col text-left">
        <div className={`flex items-baseline font-display font-black leading-none tracking-tight ${textSizes[size]}`}>
          <span className={isLight ? "text-white" : "text-gray-900"}>SEN</span>
          <span className="text-[#00B8A9] font-black">W</span>
          <span className={isLight ? "text-gray-100" : "text-gray-900"}>ORX</span>
        </div>
        <span 
          className={`block uppercase tracking-[0.25em] font-mono font-extrabold leading-none mt-1 ${subtitleSizes[size]} ${
            isLight ? "text-teal-350/90" : "text-teal-600"
          }`}
        >
          Industry 4.0
        </span>
      </div>
    </div>
  );
}
