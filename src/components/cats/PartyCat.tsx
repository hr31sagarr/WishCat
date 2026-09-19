"use client";

import React, { useState } from "react";
import { soundManager } from "@/lib/audio";

interface CatProps {
  className?: string;
  isAnimated?: boolean;
  interactive?: boolean;
}

export function PartyCat({
  className = "w-48 h-48",
  isAnimated = true,
  interactive = true,
}: CatProps) {
  const [isDancingFast, setIsDancingFast] = useState(false);

  const handleClick = () => {
    if (!interactive) return;
    setIsDancingFast(true);
    soundManager.playCelebrationChime();
    soundManager.playMeow();
    setTimeout(() => setIsDancingFast(false), 1500);
  };

  return (
    <div
      onClick={handleClick}
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      title={interactive ? "Click for party party!" : undefined}
      className={`relative inline-block select-none cursor-pointer transition-transform active:scale-95 ${className}`}
    >
      <svg
        viewBox="0 0 240 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-md overflow-visible"
      >
        <defs>
          <linearGradient id="partyFur" x1="50" y1="50" x2="190" y2="210" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fb923c" />
            <stop offset="0.6" stopColor="#f97316" />
            <stop offset="1" stopColor="#ea580c" />
          </linearGradient>
          <linearGradient id="partyHatGrad" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#a855f7" />
            <stop offset="1" stopColor="#ec4899" />
          </linearGradient>
        </defs>

        {/* Dancing Tail */}
        <path
          d="M 175 185 C 220 180, 235 130, 215 110 C 200 95, 190 120, 185 145"
          stroke="#ea580c"
          strokeWidth="16"
          strokeLinecap="round"
          className={
            isAnimated
              ? isDancingFast
                ? "animate-[tailWag_0.6s_ease-in-out_infinite]"
                : "animate-[tailWag_1.6s_ease-in-out_infinite]"
              : ""
          }
          style={{ transformOrigin: "175px 185px" }}
        />

        {/* Floating Confetti Specks around the cat */}
        {isAnimated && (
          <g className="animate-[pulse_2s_infinite]">
            <circle cx="45" cy="50" r="4" fill="#ec4899" />
            <rect x="195" y="70" width="7" height="7" rx="2" fill="#3b82f6" transform="rotate(25 195 70)" />
            <polygon points="190,40 196,44 190,48" fill="#eab308" />
            <circle cx="35" cy="140" r="3" fill="#10b981" />
            <rect x="205" y="160" width="6" height="6" rx="2" fill="#f43f5e" transform="rotate(45 205 160)" />
          </g>
        )}

        {/* Main Body with energetic bounce */}
        <g
          className={
            isAnimated
              ? isDancingFast
                ? "animate-[bounce_0.5s_infinite]"
                : "animate-[bounce_1.4s_infinite]"
              : ""
          }
          style={{ transformOrigin: "120px 180px" }}
        >
          {/* Torso */}
          <path
            d="M 65 210 C 55 145, 80 125, 120 125 C 160 125, 185 145, 175 210 Z"
            fill="url(#partyFur)"
          />

          {/* White Bib / Belly */}
          <ellipse cx="120" cy="175" rx="30" ry="32" fill="#fff7ed" />

          {/* Tabby Stripes on Torso */}
          <path d="M 68 165 C 80 167, 92 165, 96 162" stroke="#c2410c" strokeWidth="4" strokeLinecap="round" />
          <path d="M 66 185 C 78 186, 88 183, 93 180" stroke="#c2410c" strokeWidth="4" strokeLinecap="round" />
          <path d="M 172 165 C 160 167, 148 165, 144 162" stroke="#c2410c" strokeWidth="4" strokeLinecap="round" />
          <path d="M 174 185 C 162 186, 152 183, 147 180" stroke="#c2410c" strokeWidth="4" strokeLinecap="round" />

          {/* Dancing Left Arm / Streamer */}
          <g
            className={
              isAnimated
                ? isDancingFast
                  ? "animate-[pawWiggle_0.5s_infinite]"
                  : "animate-[pawWiggle_1.2s_infinite]"
                : ""
            }
            style={{ transformOrigin: "80px 150px" }}
          >
            <path d="M 80 150 C 60 140, 50 115, 60 100" stroke="#fb923c" strokeWidth="14" strokeLinecap="round" />
            <circle cx="60" cy="100" r="9" fill="#fff7ed" />
            {/* Party streamer */}
            <path
              d="M 60 95 C 45 85, 55 65, 40 55"
              stroke="#06b6d4"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
          </g>

          {/* Dancing Right Arm / Horn */}
          <g
            className={
              isAnimated
                ? isDancingFast
                  ? "animate-[pawWiggle_0.5s_infinite_reverse]"
                  : "animate-[pawWiggle_1.2s_infinite_reverse]"
                : ""
            }
            style={{ transformOrigin: "160px 150px" }}
          >
            <path d="M 160 150 C 180 140, 190 115, 180 100" stroke="#fb923c" strokeWidth="14" strokeLinecap="round" />
            <circle cx="180" cy="100" r="9" fill="#fff7ed" />
            {/* Party streamer */}
            <path
              d="M 180 95 C 195 85, 185 65, 200 55"
              stroke="#eab308"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
          </g>

          {/* Feet */}
          <ellipse cx="90" cy="208" rx="16" ry="10" fill="#fff7ed" />
          <ellipse cx="150" cy="208" rx="16" ry="10" fill="#fff7ed" />
        </g>

        {/* Head with joyful sway */}
        <g
          className={
            isAnimated
              ? isDancingFast
                ? "animate-[headBob_0.4s_infinite]"
                : "animate-[headBob_1.2s_infinite]"
              : ""
          }
          style={{ transformOrigin: "120px 95px" }}
        >
          {/* Head base */}
          <circle cx="120" cy="95" r="48" fill="url(#partyFur)" />

          {/* Tabby forehead stripes */}
          <path d="M 120 54 L 120 68" stroke="#c2410c" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 112 58 L 115 70" stroke="#c2410c" strokeWidth="3" strokeLinecap="round" />
          <path d="M 128 58 L 125 70" stroke="#c2410c" strokeWidth="3" strokeLinecap="round" />

          {/* Ears */}
          <path d="M 80 65 L 65 25 C 75 28, 90 42, 96 58 Z" fill="#fb923c" />
          <path d="M 80 60 L 70 32 C 78 35, 87 45, 92 55 Z" fill="#fda4af" />

          <path d="M 160 65 L 175 25 C 165 28, 150 42, 144 58 Z" fill="#fb923c" />
          <path d="M 160 60 L 170 32 C 162 35, 153 45, 148 55 Z" fill="#fda4af" />

          {/* FESTIVE PARTY CONE HAT */}
          <g id="partyHat" transform="translate(120, 52) rotate(-8)">
            <polygon points="0,-48 -22,8 22,8" fill="url(#partyHatGrad)" />
            {/* Hat pattern stripes/dots */}
            <circle cx="-6" cy="-12" r="3" fill="#fef08a" />
            <circle cx="7" cy="-24" r="2.5" fill="#67e8f9" />
            <circle cx="2" cy="-2" r="3.5" fill="#f43f5e" />
            <circle cx="-10" cy="2" r="2.5" fill="#a7f3d0" />
            {/* Fluffy Pom-Pom on Top */}
            <circle cx="0" cy="-50" r="7" fill="#facc15" />
          </g>

          {/* White Muzzle */}
          <ellipse cx="120" cy="107" rx="20" ry="14" fill="#fff7ed" />

          {/* Wide Sparkly Joyful Eyes */}
          <g id="leftEye" transform="translate(97, 88)">
            <circle cx="0" cy="0" r="11" fill="#1e293b" />
            <circle cx="-3" cy="-3" r="4" fill="#ffffff" />
            <circle cx="3" cy="3" r="1.8" fill="#ffffff" />
          </g>

          <g id="rightEye" transform="translate(143, 88)">
            <circle cx="0" cy="0" r="11" fill="#1e293b" />
            <circle cx="-3" cy="-3" r="4" fill="#ffffff" />
            <circle cx="3" cy="3" r="1.8" fill="#ffffff" />
          </g>

          {/* Cute Pink Cheeks / Blush */}
          <ellipse cx="86" cy="104" rx="8" ry="5" fill="#fb7185" opacity="0.6" />
          <ellipse cx="154" cy="104" rx="8" ry="5" fill="#fb7185" opacity="0.6" />

          {/* Tiny Nose */}
          <polygon points="120,103 116,98 124,98" fill="#f43f5e" />

          {/* Big Open Happy Smile */}
          <path
            d="M 113 105 C 117 114, 123 114, 127 105 Z"
            fill="#e11d48"
          />

          {/* Whiskers */}
          <line x1="75" y1="104" x2="42" y2="100" stroke="#fed7aa" strokeWidth="2" strokeLinecap="round" />
          <line x1="75" y1="110" x2="40" y2="114" stroke="#fed7aa" strokeWidth="2" strokeLinecap="round" />
          <line x1="165" y1="104" x2="198" y2="100" stroke="#fed7aa" strokeWidth="2" strokeLinecap="round" />
          <line x1="165" y1="110" x2="200" y2="114" stroke="#fed7aa" strokeWidth="2" strokeLinecap="round" />
        </g>
      </svg>
      {interactive && (
        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 text-[10px] font-medium tracking-wide text-neutral-400 opacity-75 group-hover:opacity-100">
          Tap to party
        </span>
      )}
    </div>
  );
}
