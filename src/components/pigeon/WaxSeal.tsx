"use client";

import React from "react";
import type { SealDesign } from "@/types/card";

interface WaxSealProps {
  design: SealDesign;
  color?: string;
  state?: "intact" | "stamping" | "broken";
  size?: "sm" | "md" | "lg";
  interactive?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
}

const SIZE_CLASSES = {
  sm: "w-12 h-12",
  md: "w-16 h-16",
  lg: "w-20 h-20 sm:w-24 sm:h-24",
};

function SealEmblem({ design }: { design: SealDesign }) {
  switch (design) {
    case "heart":
      return (
        <path
          d="M50 67.5C49 67.5 31 55.2 31 43.2C31 36.7 36.1 32 41.8 32C45.3 32 48.2 33.8 50 36.5C51.8 33.8 54.7 32 58.2 32C63.9 32 69 36.7 69 43.2C69 55.2 51 67.5 50 67.5Z"
          fill="rgba(255,248,236,0.9)"
        />
      );
    case "star":
      return (
        <path
          d="M50 29L55.5 41.8L69.2 43.2L58.9 52.3L61.9 65.8L50 58.7L38.1 65.8L41.1 52.3L30.8 43.2L44.5 41.8L50 29Z"
          fill="rgba(255,248,236,0.9)"
        />
      );
    case "crown":
      return (
        <path
          d="M32 60H68V64H32V60ZM33 56L30 37L42 46L50 32L58 46L70 37L67 56H33Z"
          fill="rgba(255,248,236,0.9)"
        />
      );
    case "paw":
    default:
      return (
        <g fill="rgba(255,248,236,0.92)">
          <ellipse cx="37" cy="40" rx="4.2" ry="5.6" transform="rotate(-14 37 40)" />
          <ellipse cx="46" cy="34.5" rx="4.2" ry="5.6" transform="rotate(-4 46 34.5)" />
          <ellipse cx="55.5" cy="35" rx="4.2" ry="5.6" transform="rotate(6 55.5 35)" />
          <ellipse cx="64" cy="41" rx="4" ry="5.4" transform="rotate(16 64 41)" />
          <path d="M50 45C42.2 45 36.5 51.4 37.5 58.2C38.2 63 42.5 65.8 46.5 64.8C48.5 64.3 49.4 64 50 64C50.6 64 51.5 64.3 53.5 64.8C57.5 65.8 61.8 63 62.5 58.2C63.5 51.4 57.8 45 50 45Z" />
        </g>
      );
  }
}

export default function WaxSeal({
  design,
  color = "#C93B3B",
  state = "intact",
  size = "lg",
  interactive = false,
  onClick,
  ariaLabel = "Tap wax seal to break open envelope",
}: WaxSealProps) {
  const uid = React.useId().replace(/:/g, "");
  const isBroken = state === "broken";
  const isStamping = state === "stamping";

  const content = (
    <div
      className={`relative select-none ${SIZE_CLASSES[size]} ${
        interactive && !isBroken ? "animate-seal-breathe cursor-pointer" : ""
      } ${isStamping ? "animate-seal-stamp" : ""} transition-transform duration-300 ${
        interactive && !isBroken ? "hover:scale-110 active:scale-95" : ""
      }`}
    >
      <svg
        viewBox="0 0 100 100"
        className={`w-full h-full overflow-visible transition-all duration-500 ${
          isBroken ? "opacity-0 scale-125 rotate-12" : "opacity-100"
        }`}
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`wax-grad-${uid}`} cx="36%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.32" />
            <stop offset="35%" stopColor={color} stopOpacity="1" />
            <stop offset="100%" stopColor="#2c0b0e" stopOpacity="0.92" />
          </radialGradient>
          <filter id={`wax-shadow-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="5" stdDeviation="4" floodOpacity="0.28" />
          </filter>
        </defs>

        {/* Organic melted wax outer silhouette */}
        <path
          d="M50 5C57 4 64 8 70 7C77 6 84 13 87 20C91 27 95 34 94 42C93 49 97 56 93 64C90 71 87 79 81 84C74 90 67 93 58 94C50 95 43 96 35 92C27 89 19 85 14 78C9 71 6 63 7 54C8 46 5 39 9 31C13 23 18 16 25 11C32 6 41 6 50 5Z"
          fill={color}
          filter={`url(#wax-shadow-${uid})`}
        />
        <path
          d="M50 5C57 4 64 8 70 7C77 6 84 13 87 20C91 27 95 34 94 42C93 49 97 56 93 64C90 71 87 79 81 84C74 90 67 93 58 94C50 95 43 96 35 92C27 89 19 85 14 78C9 71 6 63 7 54C8 46 5 39 9 31C13 23 18 16 25 11C32 6 41 6 50 5Z"
          fill={`url(#wax-grad-${uid})`}
        />

        {/* Pressed inner seal ring */}
        <circle
          cx="50"
          cy="50"
          r="30"
          fill="none"
          stroke="rgba(255,248,236,0.34)"
          strokeWidth="2.5"
        />
        <circle
          cx="50"
          cy="50"
          r="26"
          fill="rgba(0,0,0,0.14)"
          stroke="rgba(0,0,0,0.22)"
          strokeWidth="1.5"
        />

        {/* Embossed emblem */}
        <SealEmblem design={design} />

        {/* Glossy specular glint */}
        <ellipse
          cx="36"
          cy="30"
          rx="9"
          ry="4"
          transform="rotate(-28 36 30)"
          fill="rgba(255,255,255,0.28)"
        />
      </svg>
    </div>
  );

  if (interactive && onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel}
        className="group relative inline-flex items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-rose-300/75"
      >
        {content}
      </button>
    );
  }

  return content;
}
