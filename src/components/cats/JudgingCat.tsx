"use client";

import React, { useState } from "react";
import { soundManager } from "@/lib/audio";

interface CatProps {
  className?: string;
  isAnimated?: boolean;
  interactive?: boolean;
}

export function JudgingCat({
  className = "w-48 h-48",
  isAnimated = true,
  interactive = true,
}: CatProps) {
  const [isTapped, setIsTapped] = useState(false);

  const handleClick = () => {
    if (!interactive) return;
    setIsTapped(true);
    soundManager.playMeow();
    setTimeout(() => setIsTapped(false), 1200);
  };

  return (
    <div
      onClick={handleClick}
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      title={interactive ? "Click for a judging meow" : undefined}
      className={`relative inline-block select-none cursor-pointer transition-transform active:scale-95 ${className}`}
    >
      <svg
        viewBox="0 0 240 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-md overflow-visible"
      >
        <defs>
          <linearGradient id="charcoalCoat" x1="40" y1="40" x2="200" y2="220" gradientUnits="userSpaceOnUse">
            <stop stopColor="#374151" />
            <stop offset="0.6" stopColor="#1f2937" />
            <stop offset="1" stopColor="#111827" />
          </linearGradient>
          <linearGradient id="innerEar" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#f472b6" />
            <stop offset="1" stopColor="#fb7185" />
          </linearGradient>
          <filter id="shadow" x="-10%" y="-10%" width="130%" height="130%">
            <feDropShadow dx="0" dy="4" stdDeviation="3" floodOpacity="0.15" />
          </filter>
        </defs>

        {/* Tail */}
        <path
          d="M 175 190 C 215 185, 230 145, 215 130 C 205 120, 195 135, 190 155"
          stroke="#1f2937"
          strokeWidth="18"
          strokeLinecap="round"
          className={isAnimated ? "animate-[tailWag_4s_ease-in-out_infinite]" : ""}
          style={{ transformOrigin: "175px 190px" }}
        />

        {/* Body */}
        <path
          d="M 60 210 C 50 140, 80 120, 120 120 C 160 120, 190 140, 180 210 Z"
          fill="url(#charcoalCoat)"
          filter="url(#shadow)"
        />

        {/* Chest Fluff / Tuxedo Shirt */}
        <path
          d="M 100 135 C 120 155, 120 170, 105 200 C 115 205, 125 205, 135 200 C 120 170, 120 155, 140 135 Z"
          fill="#f3f4f6"
        />

        {/* Dapper Bowtie */}
        <g id="bowtie" transform="translate(120, 140)">
          <path d="M 0 0 L -14 -8 L -14 8 Z" fill="#ef4444" />
          <path d="M 0 0 L 14 -8 L 14 8 Z" fill="#ef4444" />
          <circle cx="0" cy="0" r="4" fill="#b91c1c" />
        </g>

        {/* Head */}
        <circle cx="120" cy="95" r="50" fill="url(#charcoalCoat)" filter="url(#shadow)" />

        {/* Left Ear */}
        <path d="M 80 65 L 68 22 C 78 26, 92 40, 98 56 Z" fill="#1f2937" />
        <path d="M 81 60 L 73 30 C 80 34, 89 44, 94 54 Z" fill="url(#innerEar)" />

        {/* Right Ear (slightly alert/perked) */}
        <path d="M 160 65 L 175 24 C 165 27, 150 40, 142 56 Z" fill="#1f2937" />
        <path d="M 159 60 L 170 32 C 162 35, 153 44, 146 54 Z" fill="url(#innerEar)" />

        {/* Cheeks */}
        <circle cx="95" cy="115" r="14" fill="#1f2937" />
        <circle cx="145" cy="115" r="14" fill="#1f2937" />

        {/* Eyes */}
        {/* Left Eye: half-lidded, deadpan */}
        <g id="leftEye" transform="translate(95, 90)">
          <ellipse cx="0" cy="0" rx="10" ry="11" fill="#fbbf24" />
          <ellipse cx="1" cy="0" rx="3" ry="8" fill="#111827" />
          {/* Upper eyelid covering half */}
          <path d="M -11 -1 C -5 6, 5 6, 11 -1 L 11 -12 L -11 -12 Z" fill="#374151" />
        </g>

        {/* Right Eye: Raised brow, side-eye judgment */}
        <g
          id="rightEye"
          transform="translate(145, 90)"
          className={
            isAnimated
              ? isTapped
                ? "animate-[bounce_0.5s_infinite]"
                : "animate-[browRaise_3s_ease-in-out_infinite]"
              : ""
          }
          style={{ transformOrigin: "145px 90px" }}
        >
          <ellipse cx="0" cy="0" rx="10" ry="11" fill="#fbbf24" />
          <ellipse cx="-2" cy="0" rx="3" ry="8" fill="#111827" />
          {/* Eyebrow / arched lid */}
          <path
            d="M -12 -5 C -6 -13, 8 -13, 14 -4"
            stroke="#111827"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </g>

        {/* Little Pink Nose */}
        <polygon points="120,103 115,97 125,97" fill="#fb7185" />

        {/* Sarcastic Smirk Mouth */}
        <path
          d="M 120 103 C 120 108, 126 110, 133 107"
          stroke="#e5e7eb"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M 120 103 C 120 107, 116 109, 112 107"
          stroke="#e5e7eb"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Whiskers */}
        <line x1="72" y1="102" x2="40" y2="98" stroke="#d1d5db" strokeWidth="2" strokeLinecap="round" />
        <line x1="72" y1="107" x2="38" y2="112" stroke="#d1d5db" strokeWidth="2" strokeLinecap="round" />
        <line x1="168" y1="102" x2="200" y2="98" stroke="#d1d5db" strokeWidth="2" strokeLinecap="round" />
        <line x1="168" y1="107" x2="202" y2="112" stroke="#d1d5db" strokeWidth="2" strokeLinecap="round" />

        {/* Left Rested Paw */}
        <ellipse cx="90" cy="205" rx="15" ry="10" fill="#374151" />

        {/* Right Impatient Paw Tapping */}
        <g
          className={
            isAnimated
              ? "animate-[pawTap_1.8s_ease-in-out_infinite]"
              : ""
          }
          style={{ transformOrigin: "150px 200px" }}
        >
          <ellipse cx="150" cy="205" rx="15" ry="10" fill="#374151" />
          <line x1="145" y1="202" x2="145" y2="212" stroke="#111827" strokeWidth="2" />
          <line x1="155" y1="202" x2="155" y2="212" stroke="#111827" strokeWidth="2" />
        </g>
      </svg>
      {interactive && (
        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 text-[10px] font-medium tracking-wide text-neutral-400 opacity-75 group-hover:opacity-100">
          Tap for meow
        </span>
      )}
    </div>
  );
}
