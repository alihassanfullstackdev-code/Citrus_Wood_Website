import React from "react";

interface LogoProps {
  className?: string;
  size?: "sm" | "lg";
}

export default function CitrusWoodLogo({ className = "", size = "sm" }: LogoProps) {
  const isLg = size === "lg";

  return (
    <div
      className={`inline-flex items-center gap-2.5 sm:gap-3 select-none ${className}`}
      aria-label="Citrus Wood Logo"
    >
      {/* Exact Golden Citrus-Leaf & Wood-Grain Emblem */}
      <svg
        width={isLg ? 62 : 46}
        height={isLg ? 66 : 49}
        viewBox="0 0 100 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="cwGold" x1="15%" y1="5%" x2="85%" y2="95%">
            <stop offset="0%" stopColor="#efe0a8" />
            <stop offset="48%" stopColor="#d4b572" />
            <stop offset="100%" stopColor="#a98744" />
          </linearGradient>
        </defs>

        {/* Left Tall Leaf */}
        <path
          d="M44 43 C32 33, 27 18, 29 7 C40 13, 47 26, 46 42 Z"
          fill="url(#cwGold)"
        />
        <path
          d="M44 41 C39 30, 35 20, 32 13"
          stroke="#1d4935"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Right Smaller Leaf */}
        <path
          d="M50 43 C49 32, 54 21, 64 17 C65 28, 60 39, 51 44 Z"
          fill="url(#cwGold)"
        />
        <path
          d="M51 42 C54 34, 57 28, 61 23"
          stroke="#1d4935"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Left Ribbed Citrus Wing */}
        <path
          d="M42 86 C27 72, 23 52, 25 36 C37 40, 47 50, 50 61 C45 69, 43 78, 42 86 Z"
          fill="url(#cwGold)"
        />
        <g stroke="#1d4935" strokeWidth="2.2" strokeLinecap="round">
          <path d="M29 44 C35 46, 41 51, 45 56" />
          <path d="M28 53 C34 55, 40 59, 44 64" />
          <path d="M29 62 C34 64, 38 68, 42 72" />
          <path d="M32 71 C36 73, 39 76, 41 79" />
        </g>

        {/* Right Swirling Wood-Grain Citrus Half */}
        <path
          d="M43 87 C41 68, 49 52, 65 49 C74 48, 80 51, 82 55 C83 74, 74 92, 59 95 C52 96, 46 93, 43 87 Z"
          fill="url(#cwGold)"
        />
        {/* Concentric Wood-Grain Swirls */}
        <path
          d="M48 85 C47 71, 54 58, 66 56 C73 55, 76 58, 77 62 C77 75, 70 88, 59 89 C54 90, 50 88, 48 85 Z"
          fill="none"
          stroke="#1d4935"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M53 82 C52 72, 57 63, 66 62 C70 61, 72 63, 72 67 C72 75, 67 83, 60 84 C56 84, 54 83, 53 82 Z"
          fill="none"
          stroke="#1d4935"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M58 78 C58 72, 61 68, 65 68 C68 68, 68 72, 66 76 C64 78, 61 79, 59 77 C58 75, 60 72, 63 72"
          fill="none"
          stroke="#1d4935"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>

      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-[0.06em] text-[#fffaf0] ${
            isLg ? "text-[26px] sm:text-[30px]" : "text-[18px] sm:text-[21px]"
          }`}
        >
          CITRUS WOOD
        </span>
        <span
          className={`font-semibold tracking-[0.22em] uppercase text-[#d8be82] mt-1 ${
            isLg ? "text-[10px]" : "text-[8px] sm:text-[9px]"
          }`}
        >
          SARGODHA KINNOW &bull; 10 KG
        </span>
      </div>
    </div>
  );
}
