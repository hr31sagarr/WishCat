"use client";

import React, { useEffect, useId, useState } from "react";
import { playCatPurr } from "@/lib/soundEffects";

export type WishCatMood =
  | "happy"
  | "writing"
  | "memories"
  | "courier"
  | "sleeping"
  | "celebrating";

interface WishCatMascotProps {
  mood?: WishCatMood;
  themeColor?: string;
  size?: "sm" | "md" | "lg";
  interactive?: boolean;
  caption?: string;
  className?: string;
}

const PET_WHISPERS = [
  "Purr... sending you a warm hug!",
  "Made with extra love & whiskers",
  "You mean the world to someone!",
  "Tap anytime for a cozy purr",
  "Sending sunshine & happy tears",
];

const SIZE_MAP = {
  sm: "w-16 h-16",
  md: "w-24 h-24",
  lg: "w-32 h-32 sm:w-36 sm:h-36",
};

/**
 * Adorable interactive WishCat kitty companion with blinking eyes, wagging tail,
 * contextual props per step/stage, and click-to-pet purr & floating hearts.
 */
export default function WishCatMascot({
  mood = "happy",
  themeColor = "#EB6F82",
  size = "md",
  interactive = true,
  caption,
  className = "",
}: WishCatMascotProps) {
  const uid = useId().replace(/:/g, "");
  const [purring, setPurring] = useState(false);
  const [petCount, setPetCount] = useState(0);
  const [hearts, setHearts] = useState<number[]>([]);

  useEffect(() => {
    if (!purring) return;
    const t = setTimeout(() => setPurring(false), 1800);
    return () => clearTimeout(t);
  }, [purring]);

  const handlePet = () => {
    if (!interactive) return;
    playCatPurr();
    setPurring(true);
    setPetCount((c) => c + 1);
    const id = Date.now() + Math.random();
    setHearts((prev) => [...prev.slice(-4), id]);
    setTimeout(() => {
      setHearts((prev) => prev.filter((item) => item !== id));
    }, 1600);
  };

  const activeWhisper = purring
    ? PET_WHISPERS[(petCount - 1) % PET_WHISPERS.length]
    : caption;

  const isHappySquint = purring || mood === "celebrating";
  const isSleeping = !purring && mood === "sleeping";

  const svgMarkup = (
    <div
      className={`relative inline-flex items-center justify-center select-none ${SIZE_MAP[size]} ${
        purring ? "animate-cat-purr" : "animate-cat-breathe"
      }`}
    >
      {/* Floating heart pops when petted */}
      {hearts.map((id, idx) => (
        <span
          key={id}
          aria-hidden="true"
          className="animate-heart-float pointer-events-none absolute -top-2 text-sm sm:text-base z-20"
          style={{
            left: `${36 + (idx % 3) * 14}%`,
            color: themeColor,
          }}
        >
          ♥
        </span>
      ))}

      <svg
        viewBox="0 0 160 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible drop-shadow-[0_10px_18px_rgba(165,94,86,0.16)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`coat-${uid}`} x1="40" y1="30" x2="120" y2="145" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF7EE" />
            <stop offset="60%" stopColor="#FDE5CF" />
            <stop offset="100%" stopColor="#F7CCA8" />
          </linearGradient>
          <linearGradient id={`belly-${uid}`} x1="80" y1="90" x2="80" y2="140" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#FFF4EA" />
          </linearGradient>
        </defs>

        {/* Soft ground glow */}
        <ellipse cx="80" cy="144" rx="44" ry="8" fill={themeColor} opacity="0.14" />

        {/* Wagging Tail */}
        <path
          d="M36 122 C16 118, 13 94, 27 89 C34 86, 37 94, 33 102 C29 109, 34 114, 42 115"
          stroke="#F5C39B"
          strokeWidth="12"
          strokeLinecap="round"
          className="animate-cat-tail"
        />
        <path
          d="M27 89 C32 87, 36 92, 34 98"
          stroke="#FFF7EE"
          strokeWidth="7"
          strokeLinecap="round"
          className="animate-cat-tail"
        />

        {/* Chubby Body */}
        <ellipse
          cx="80"
          cy="115"
          rx="36"
          ry="29"
          fill={`url(#coat-${uid})`}
          stroke="#E7B38B"
          strokeWidth="2"
        />
        {/* Cozy Cream Belly Patch */}
        <ellipse cx="80" cy="120" rx="22" ry="19" fill={`url(#belly-${uid})`} />

        {/* Ears */}
        <path
          d="M42 57 C36 33, 47 23, 62 39 Z"
          fill="#F9D5B5"
          stroke="#E7B38B"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M46 51 C43 38, 49 32, 57 42 Z" fill="#FFB8C6" opacity="0.85" />

        <path
          d="M118 57 C124 33, 113 23, 98 39 Z"
          fill="#F9D5B5"
          stroke="#E7B38B"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M114 51 C117 38, 111 32, 103 42 Z" fill="#FFB8C6" opacity="0.85" />

        {/* Round Plump Head */}
        <ellipse
          cx="80"
          cy="68"
          rx="42"
          ry="34"
          fill={`url(#coat-${uid})`}
          stroke="#E7B38B"
          strokeWidth="2"
        />

        {/* Soft Peach Tabby Forehead Stripes */}
        <path d="M74 37 L75 45 M80 35 L80 46 M86 37 L85 45" stroke="#E8A276" strokeWidth="3" strokeLinecap="round" opacity="0.7" />

        {/* Courier Beret Cap when in courier mood */}
        {mood === "courier" && (
          <g transform="translate(56, 20) rotate(-8)">
            <ellipse cx="26" cy="15" rx="20" ry="9" fill={themeColor} />
            <circle cx="26" cy="6" r="3.5" fill={themeColor} />
            <path d="M11 18 Q26 23 41 18" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
          </g>
        )}

        {/* Expressive Eyes */}
        {isSleeping ? (
          <g stroke="#4E3430" strokeWidth="2.6" strokeLinecap="round">
            <path d="M55 68 Q62 73 69 68" />
            <path d="M91 68 Q98 73 105 68" />
          </g>
        ) : isHappySquint ? (
          <g stroke="#4E3430" strokeWidth="2.8" strokeLinecap="round">
            <path d="M55 68 Q62 60 69 68" />
            <path d="M91 68 Q98 60 105 68" />
          </g>
        ) : (
          <g className="animate-cat-blink">
            <circle cx="62" cy="67" r="6.4" fill="#3B2624" />
            <circle cx="64.2" cy="64.6" r="2.3" fill="#FFFFFF" />
            <circle cx="59.5" cy="69.5" r="1.1" fill="#FFFFFF" opacity="0.8" />

            <circle cx="98" cy="67" r="6.4" fill="#3B2624" />
            <circle cx="100.2" cy="64.6" r="2.3" fill="#FFFFFF" />
            <circle cx="95.5" cy="69.5" r="1.1" fill="#FFFFFF" opacity="0.8" />
          </g>
        )}

        {/* Rosy Blush Cheeks */}
        <ellipse
          cx="49"
          cy="76"
          rx="7"
          ry="4.2"
          fill="#FF8FA3"
          opacity={purring ? 0.8 : 0.55}
        />
        <ellipse
          cx="111"
          cy="76"
          rx="7"
          ry="4.2"
          fill="#FF8FA3"
          opacity={purring ? 0.8 : 0.55}
        />

        {/* Cute Nose & Smile */}
        <polygon points="77,73 83,73 80,77" fill="#FF8FA3" />
        <path
          d="M73 79 Q76.5 83 80 78.5 Q83.5 83 87 79"
          stroke="#4E3430"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Whiskers */}
        <g stroke="#C9997A" strokeWidth="1.6" strokeLinecap="round" opacity="0.8">
          <path d="M35 69 L47 71 M33 76 L46 76" />
          <path d="M125 69 L113 71 M127 76 L114 76" />
        </g>

        {/* Neck Ribbon Collar + Tiny Gold Bell */}
        <path
          d="M52 96 Q80 105 108 96"
          stroke={themeColor}
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <circle cx="80" cy="103" r="5" fill="#FCD34D" stroke="#D99B26" strokeWidth="1.4" />
        <circle cx="80" cy="104" r="1.4" fill="#925E12" />

        {/* Contextual Mood Props */}
        {mood === "writing" && (
          <g transform="translate(103, 94) rotate(-18)">
            <rect x="0" y="0" width="7" height="24" rx="3.5" fill={themeColor} />
            <polygon points="0,24 7,24 3.5,31" fill="#FDE68A" />
            <circle cx="3.5" cy="-2" r="5" fill="#FF8FA3" />
          </g>
        )}

        {mood === "memories" && (
          <g transform="translate(96, 102) rotate(10)">
            <rect x="0" y="0" width="28" height="32" rx="4" fill="#FFFFFF" stroke="#EEDFD0" strokeWidth="1.8" />
            <rect x="4" y="4" width="20" height="18" rx="2" fill="#FFE4EC" />
            <path d="M14 17 C14 17 9 13 9 10.5 C9 8.8 10.5 8 11.8 8 C12.8 8 13.5 8.6 14 9.5 C14.5 8.6 15.2 8 16.2 8 C17.5 8 19 8.8 19 10.5 C19 13 14 17 14 17 Z" fill={themeColor} />
          </g>
        )}

        {mood === "celebrating" && (
          <g>
            <path d="M22 44 L25 37 L28 44 L35 47 L28 50 L25 57 L22 50 L15 47 Z" fill="#FBBF24" />
            <path d="M132 36 L134 31 L136 36 L141 38 L136 40 L134 45 L132 40 L127 38 Z" fill={themeColor} />
          </g>
        )}

        {isSleeping && (
          <text x="115" y="44" fill={themeColor} fontSize="14" fontWeight="800" opacity="0.8">
            zZz
          </text>
        )}

        {/* Cozy Front Paws */}
        <ellipse
          cx="62"
          cy="132"
          rx="10"
          ry="7.5"
          fill="#FFF7EE"
          stroke="#E7B38B"
          strokeWidth="1.8"
        />
        <ellipse
          cx="98"
          cy="132"
          rx="10"
          ry="7.5"
          fill="#FFF7EE"
          stroke="#E7B38B"
          strokeWidth="1.8"
        />
      </svg>
    </div>
  );

  return (
    <div className={`inline-flex flex-col items-center gap-1.5 ${className}`}>
      {activeWhisper && (
        <span
          className="px-3 py-1 rounded-full bg-white/95 border border-[#f1ddd6] text-[11px] font-semibold text-[#5a3b37] shadow-xs whitespace-nowrap transition-all"
        >
          {activeWhisper}
        </span>
      )}

      {interactive ? (
        <button
          type="button"
          onClick={handlePet}
          title="Tap to pet WishCat"
          aria-label="Pet WishCat companion"
          className="group relative rounded-3xl p-1 hover:scale-105 active:scale-95 transition-transform cursor-pointer"
        >
          {svgMarkup}
        </button>
      ) : (
        svgMarkup
      )}
    </div>
  );
}
