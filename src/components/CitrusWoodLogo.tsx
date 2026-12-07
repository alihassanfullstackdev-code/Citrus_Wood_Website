import React from "react";

interface LogoProps {
  className?: string;
  size?: "sm" | "lg";
}

export default function CitrusWoodLogo({ className = "", size = "sm" }: LogoProps) {
  const width = size === "lg" ? 196 : 128;
  const height = size === "lg" ? 96 : 64;

  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      <svg
        width={width}
        height={height}
        viewBox="0 0 220 112"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Citrus Wood Logo"
      >
        {/* Outer sunrise arch */}
        <path
          d="M52 58C52 29.8 77.9 10 110 10C142.1 10 168 29.8 168 58"
          stroke="#c8dc83"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Sun rays */}
        <g stroke="#c8dc83" strokeWidth="1.8" strokeLinecap="round">
          <line x1="110" y1="18" x2="110" y2="27" />
          <line x1="92" y1="22" x2="96" y2="30" />
          <line x1="128" y1="22" x2="124" y2="30" />
          <line x1="77" y1="32" x2="84" y2="38" />
          <line x1="143" y1="32" x2="136" y2="38" />
        </g>
        {/* Rising sun in orange-demo citrus orange */}
        <path
          d="M90 50C90 38.95 98.95 30 110 30C121.05 30 130 38.95 130 50H90Z"
          fill="#f28a32"
        />
        {/* Orchard silhouettes */}
        <circle cx="71" cy="46" r="6.5" fill="#fffaf0" opacity="0.9" />
        <circle cx="81" cy="48" r="5" fill="#fffaf0" opacity="0.8" />
        <circle cx="149" cy="46" r="6.5" fill="#fffaf0" opacity="0.9" />
        <circle cx="139" cy="48" r="5" fill="#fffaf0" opacity="0.8" />
        {/* Rolling farm hills */}
        <path
          d="M46 60C68 50 92 50 114 58C136 66 156 54 174 60"
          stroke="#fffaf0"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M55 66C80 58 104 60 128 65C146 68 160 63 168 65"
          stroke="#c8dc83"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.85"
        />
        {/* Brand Wordmark */}
        <text
          x="110"
          y="89"
          textAnchor="middle"
          fill="#fffaf0"
          fontFamily="var(--font-playfair), Georgia, serif"
          fontWeight="800"
          fontSize="24"
          letterSpacing="1.8"
        >
          CITRUS WOOD
        </text>
        <text
          x="110"
          y="104"
          textAnchor="middle"
          fill="#c8dc83"
          fontFamily="var(--font-dm-sans), sans-serif"
          fontWeight="600"
          fontSize="8.5"
          letterSpacing="3.2"
        >
          SARGODHA KINNOW &bull; 10 KG
        </text>
      </svg>
    </div>
  );
}
