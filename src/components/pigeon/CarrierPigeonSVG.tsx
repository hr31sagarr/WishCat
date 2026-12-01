"use client";

import React from "react";

interface CarrierPigeonSVGProps {
  mode?: "carrying" | "perched" | "departing";
  themeColor?: string;
  envelopeBg?: string;
  className?: string;
}

/**
 * Articulated vector illustration of WishCat's Courier Pigeon carrying a
 * ribbon-tied wax-sealed envelope across the sky.
 */
export default function CarrierPigeonSVG({
  mode = "carrying",
  themeColor = "#EB6F82",
  envelopeBg = "#FFF2F4",
  className = "w-56 h-44",
}: CarrierPigeonSVGProps) {
  const uid = React.useId().replace(/:/g, "");
  const isCarrying = mode === "carrying";

  return (
    <div className={`relative select-none ${className}`}>
      <svg
        viewBox="0 0 280 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible drop-shadow-[0_14px_24px_rgba(165,94,86,0.16)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`body-${uid}`} x1="65" y1="62" x2="185" y2="145" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#FDF4F2" />
            <stop offset="100%" stopColor="#E9DCDF" />
          </linearGradient>
          <linearGradient id={`wing-${uid}`} x1="90" y1="20" x2="165" y2="115" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFDFC" />
            <stop offset="65%" stopColor="#F1E6EB" />
            <stop offset="100%" stopColor="#D6C6D2" />
          </linearGradient>
          <linearGradient id={`neck-${uid}`} x1="150" y1="60" x2="185" y2="105" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A9D6CD" stopOpacity="0.6" />
            <stop offset="55%" stopColor="#D4B5DF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Soft airborne motion puffs & tiny floating heart */}
        <g className="opacity-60">
          <circle cx="38" cy="112" r="3" fill="#E8C6CE" />
          <circle cx="24" cy="120" r="2.5" fill="#F2D7DC" />
          <path
            d="M20 96 C38 92, 50 96, 62 94"
            stroke="#E5CBD1"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="4 6"
          />
          <path
            d="M236 52 C236 52 229 47 229 43 C229 40.5 231 39 233 39 C234.5 39 235.5 39.8 236 41 C236.5 39.8 237.5 39 239 39 C241 39 243 40.5 243 43 C243 47 236 52 236 52 Z"
            fill={themeColor}
            opacity="0.7"
          />
        </g>

        {/* Back Wing (flapping asynchronously) */}
        <g className={mode === "perched" ? "" : "animate-wing-back"}>
          <path
            d="M126 88 C108 32, 62 18, 42 36 C55 58, 72 78, 102 95 Z"
            fill="#E3D4DC"
            stroke="#BAA9B5"
            strokeWidth="1.5"
          />
          <path
            d="M58 40 C74 52, 88 68, 105 86"
            stroke="#BAA9B5"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>

        {/* Tail Feathers */}
        <path
          d="M78 110 L26 98 C22 104, 24 114, 34 118 L76 122 Z"
          fill="#DECED7"
          stroke="#BAA9B5"
          strokeWidth="1.5"
        />
        <path
          d="M74 117 L24 121 C24 129, 31 136, 42 135 L78 128 Z"
          fill="#EFE3E8"
          stroke="#BAA9B5"
          strokeWidth="1.5"
        />

        {/* Dainty feet tucked or perched */}
        <path
          d="M124 134 L116 149 M116 149 L109 152 M116 149 L121 153"
          stroke="#EB7B7B"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M138 135 L131 150 M131 150 L124 153 M131 150 L136 154"
          stroke="#F48F8F"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Pigeon Torso & Head */}
        <path
          d="M74 115 C74 88, 102 78, 134 80 C150 81, 158 64, 166 52 C175 40, 194 40, 202 52 C209 62, 204 76, 197 84 C190 92, 189 109, 179 124 C166 142, 134 146, 104 136 C86 130, 74 124, 74 115 Z"
          fill={`url(#body-${uid})`}
          stroke="#C9B7C2"
          strokeWidth="1.6"
        />

        {/* Iridescent Pigeon Neck Collar */}
        <path
          d="M153 76 C165 68, 184 72, 190 86 C185 96, 173 103, 158 99 C150 96, 148 83, 153 76 Z"
          fill={`url(#neck-${uid})`}
        />

        {/* Courier Scarf fluttering cleanly */}
        <path
          d="M150 84 C166 90, 184 86, 191 80 C193 86, 187 95, 170 96 C154 97, 145 91, 150 84 Z"
          fill={themeColor}
        />
        <path
          d="M152 89 C132 95, 114 91, 102 82 C110 95, 128 103, 150 96 Z"
          fill={themeColor}
          opacity="0.92"
        />

        {/* Cute Expressive Eye & Rosy Cheek Blush */}
        <circle cx="187" cy="56" r="4.6" fill="#3B2624" />
        <circle cx="188.7" cy="54.3" r="1.6" fill="#FFFFFF" />
        <ellipse cx="181" cy="65" rx="5.2" ry="3" fill="#FF8FA3" opacity="0.65" />

        {/* Courier Cap Accent */}
        <path
          d="M167 47 C171 36, 190 34, 198 44 L170 49 Z"
          fill={themeColor}
        />
        <path
          d="M192 43 L206 46 C202 49, 195 49, 189 47 Z"
          fill="#4A302C"
        />

        {/* Beak */}
        <path
          d="M201 58 L220 63 L202 68 Z"
          fill="#F5A642"
          stroke="#D6882B"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />

        {/* Front Wing */}
        <g className={mode === "perched" ? "" : "animate-wing-front"}>
          <path
            d="M142 94 C134 40, 88 22, 60 44 C70 74, 96 104, 134 114 C146 116, 145 104, 142 94 Z"
            fill={`url(#wing-${uid})`}
            stroke="#BAA9B5"
            strokeWidth="1.6"
          />
          <path
            d="M78 52 C92 70, 108 88, 128 101 M94 45 C106 62, 119 80, 134 95"
            stroke="#C7B6C1"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>

        {/* Envelope Tied to Beak / Satin Ribbon */}
        {isCarrying && (
          <g transform="translate(178, 66)">
            {/* Satin Ribbon connecting beak to envelope */}
            <path
              d="M36 -3 C39 10, 34 22, 24 31"
              stroke={themeColor}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M36 -3 C44 10, 48 22, 46 31"
              stroke={themeColor}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            {/* Tilted Sealed Mini Envelope */}
            <g transform="rotate(-7 35 45)">
              <rect
                x="2"
                y="26"
                width="68"
                height="46"
                rx="6"
                fill={envelopeBg}
                stroke="#CBBFA9"
                strokeWidth="1.8"
              />
              {/* Flap lines */}
              <path
                d="M3 28 L36 53 L69 28"
                stroke="#CBBFA9"
                strokeWidth="1.6"
                fill="rgba(0,0,0,0.03)"
                strokeLinejoin="round"
              />
              <path
                d="M4 70 L28 49 M68 70 L44 49"
                stroke="#D6CCB9"
                strokeWidth="1.4"
              />
              {/* Tiny Wax Seal */}
              <circle cx="36" cy="49" r="8" fill={themeColor} />
              <circle cx="36" cy="49" r="5" fill="none" stroke="rgba(255,248,236,0.6)" strokeWidth="1.2" />
            </g>
          </g>
        )}
      </svg>

      {/* Drifting Feather Accent */}
      {mode !== "perched" && (
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5 absolute -left-2 top-16 text-[#CBD3E0] animate-feather pointer-events-none"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M20 3C14 3 7 8 4 17C8 16 14 14 18 9C19 7 20 5 20 3Z" />
        </svg>
      )}
    </div>
  );
}
