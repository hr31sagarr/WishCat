"use client";

import React, { useState } from "react";
import { soundManager } from "@/lib/audio";

interface CatProps {
  className?: string;
  isAnimated?: boolean;
  interactive?: boolean;
}

export function SleepyCat({
  className = "w-48 h-48",
  isAnimated = true,
  interactive = true,
}: CatProps) {
  const [isAwake, setIsAwake] = useState(false);

  const handleClick = () => {
    if (!interactive) return;
    setIsAwake(true);
    soundManager.playPurr();
    setTimeout(() => soundManager.playMeow(), 400);
    setTimeout(() => setIsAwake(false), 3000);
  };

  return (
    <div
      onClick={handleClick}
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      title={interactive ? "Tap to wake me up!" : undefined}
      className={`relative inline-block select-none cursor-pointer transition-transform active:scale-95 ${className}`}
    >
      <svg
        viewBox="0 0 240 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-md overflow-visible"
      >
        <defs>
          <linearGradient id="calicoCream" x1="40" y1="40" x2="200" y2="200" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fef3c7" />
            <stop offset="0.7" stopColor="#fde68a" />
            <stop offset="1" stopColor="#fcd34d" />
          </linearGradient>
          <linearGradient id="cushionGrad" x1="20" y1="180" x2="220" y2="220" gradientUnits="userSpaceOnUse">
            <stop stopColor="#818cf8" />
            <stop offset="1" stopColor="#6366f1" />
          </linearGradient>
          <linearGradient id="nightCap" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#0284c7" />
            <stop offset="1" stopColor="#0369a1" />
          </linearGradient>
        </defs>

        {/* Floating Animated Zzzs */}
        {isAnimated && !isAwake && (
          <g className="font-bold font-sans text-sky-500 select-none">
            <text
              x="170"
              y="55"
              fontSize="16"
              fill="#38bdf8"
              opacity="0.9"
              className="animate-[floatZ1_2.5s_infinite]"
            >
              z
            </text>
            <text
              x="185"
              y="40"
              fontSize="20"
              fill="#0284c7"
              opacity="0.8"
              className="animate-[floatZ2_2.5s_infinite]"
            >
              Z
            </text>
            <text
              x="200"
              y="22"
              fontSize="24"
              fill="#0369a1"
              opacity="0.7"
              className="animate-[floatZ3_2.5s_infinite]"
            >
              Z
            </text>
          </g>
        )}

        {/* Soft Cozy Cushion Base */}
        <ellipse cx="120" cy="205" rx="90" ry="24" fill="url(#cushionGrad)" />
        {/* Cushion tassels */}
        <circle cx="30" cy="205" r="4" fill="#fbbf24" />
        <circle cx="210" cy="205" r="4" fill="#fbbf24" />

        {/* Curled Resting Tail */}
        <path
          d="M 175 195 C 195 200, 205 180, 195 165 C 185 150, 160 160, 165 175"
          stroke="#d97706"
          strokeWidth="15"
          strokeLinecap="round"
          className={
            isAnimated
              ? isAwake
                ? "animate-[tailWag_1s_infinite]"
                : "animate-[tailWag_4s_ease-in-out_infinite]"
              : ""
          }
          style={{ transformOrigin: "175px 195px" }}
        />

        {/* Chubby Body (Breathing / Sleeping expansion) */}
        <g
          className={
            isAnimated
              ? isAwake
                ? "animate-[pulse_1.5s_ease-in-out_infinite]"
                : "animate-[sleepBreath_3.5s_ease-in-out_infinite]"
              : ""
          }
          style={{ transformOrigin: "120px 170px" }}
        >
          <ellipse cx="120" cy="170" rx="60" ry="40" fill="url(#calicoCream)" />

          {/* Calico Patches on Back */}
          <path
            d="M 80 150 C 95 140, 110 155, 100 170 C 90 180, 75 170, 80 150 Z"
            fill="#d97706"
            opacity="0.9"
          />
          <path
            d="M 140 160 C 155 150, 170 165, 160 180 C 150 190, 135 180, 140 160 Z"
            fill="#475569"
            opacity="0.85"
          />

          {/* Front Paws tucked in */}
          <ellipse cx="100" cy="195" rx="14" ry="9" fill="#fef3c7" />
          <ellipse cx="140" cy="195" rx="14" ry="9" fill="#fef3c7" />
        </g>

        {/* Head */}
        <g
          className={
            isAnimated
              ? isAwake
                ? "animate-[bounce_0.6s_1]"
                : "animate-[sleepBob_3.5s_ease-in-out_infinite]"
              : ""
          }
          style={{ transformOrigin: "120px 115px" }}
        >
          {/* Head Base */}
          <circle cx="120" cy="115" r="44" fill="url(#calicoCream)" />

          {/* Calico Face Patch (over one ear and eye) */}
          <path
            d="M 120 75 C 145 75, 160 90, 155 118 C 150 135, 130 130, 120 120 Z"
            fill="#d97706"
            opacity="0.9"
          />

          {/* Ears */}
          <g
            className={
              isAnimated && isAwake ? "animate-[earPerk_0.5s_ease-out_1]" : ""
            }
          >
            {/* Left Ear */}
            <path d="M 84 88 L 72 50 C 82 54, 95 66, 100 80 Z" fill="#fde68a" />
            <path d="M 85 84 L 76 58 C 82 61, 91 70, 95 79 Z" fill="#f472b6" />

            {/* Right Ear */}
            <path d="M 156 88 L 168 50 C 158 54, 145 66, 140 80 Z" fill="#d97706" />
            <path d="M 155 84 L 164 58 C 158 61, 149 70, 145 79 Z" fill="#f472b6" />
          </g>

          {/* Nightcap (cozy blue with star pompom) */}
          <g id="nightcap" transform="translate(100, 75) rotate(-20)">
            <path
              d="M -5 10 C 15 -10, 45 -15, 60 15 C 40 10, 20 18, -5 10 Z"
              fill="url(#nightCap)"
            />
            {/* White fluffy trim */}
            <rect x="-10" y="8" width="70" height="8" rx="4" fill="#ffffff" opacity="0.9" />
            {/* Tip pompom star */}
            <circle cx="65" cy="20" r="6" fill="#fef08a" />
          </g>

          {/* Eyes State: Sleeping vs Awake */}
          {!isAwake ? (
            /* Sleeping: Happy curved sleepy eyes */
            <g id="sleepingEyes">
              <path
                d="M 92 112 C 98 120, 108 120, 114 112"
                stroke="#78350f"
                strokeWidth="3.5"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M 126 112 C 132 120, 142 120, 148 112"
                stroke="#78350f"
                strokeWidth="3.5"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          ) : (
            /* Awake: Big round surprised cheerful eyes */
            <g id="awakeEyes">
              <circle cx="102" cy="110" r="10" fill="#0f172a" />
              <circle cx="99" cy="107" r="3.5" fill="#ffffff" />
              <circle cx="138" cy="110" r="10" fill="#0f172a" />
              <circle cx="135" cy="107" r="3.5" fill="#ffffff" />
            </g>
          )}

          {/* Pink Nose */}
          <polygon points="120,122 116,118 124,118" fill="#fb7185" />

          {/* Mouth: Snore/Yawn vs Sweet Meow Smile */}
          {!isAwake ? (
            /* Gentle relaxed sleeping mouth */
            <path
              d="M 116 125 C 118 129, 122 129, 124 125"
              stroke="#78350f"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
          ) : (
            /* Yawn into Happy open mouth */
            <path
              d="M 114 125 C 117 134, 123 134, 126 125 Z"
              fill="#f43f5e"
            />
          )}

          {/* Soft Cheeks */}
          <ellipse cx="90" cy="122" rx="7" ry="4" fill="#fda4af" opacity="0.6" />
          <ellipse cx="150" cy="122" rx="7" ry="4" fill="#fda4af" opacity="0.6" />

          {/* Whiskers */}
          <line x1="82" y1="120" x2="52" y2="118" stroke="#d97706" strokeWidth="2" strokeLinecap="round" />
          <line x1="82" y1="125" x2="50" y2="128" stroke="#d97706" strokeWidth="2" strokeLinecap="round" />
          <line x1="158" y1="120" x2="188" y2="118" stroke="#78350f" strokeWidth="2" strokeLinecap="round" />
          <line x1="158" y1="125" x2="190" y2="128" stroke="#78350f" strokeWidth="2" strokeLinecap="round" />
        </g>
      </svg>
      {interactive && (
        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 text-[10px] font-medium tracking-wide text-neutral-400 opacity-75 group-hover:opacity-100">
          Tap to wake up
        </span>
      )}
    </div>
  );
}
