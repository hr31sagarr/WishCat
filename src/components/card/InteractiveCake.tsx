"use client";

import React, { useState } from "react";
import { soundManager } from "@/lib/audio";
import { Occasion } from "@/types/card";
import { Sparkles, Flame, Wind, RotateCcw } from "lucide-react";

interface InteractiveCakeProps {
  occasion: Occasion;
  receiverName: string;
  onAllCandlesOut?: () => void;
  className?: string;
}

export function InteractiveCake({
  occasion,
  receiverName,
  onAllCandlesOut,
  className = "",
}: InteractiveCakeProps) {
  // 3 candles state: true = lit, false = blown out
  const [candles, setCandles] = useState<[boolean, boolean, boolean]>([true, true, true]);
  const [celebrated, setCelebrated] = useState(false);

  const allOut = candles.every((c) => !c);

  const blowCandle = (idx: number) => {
    if (!candles[idx]) return;

    soundManager.playBlowCandle();

    const next: [boolean, boolean, boolean] = [...candles];
    next[idx] = false;
    setCandles(next);

    if (next.every((c) => !c)) {
      setCelebrated(true);
      setTimeout(() => {
        soundManager.playCelebrationChime();
        soundManager.playMeow();
        onAllCandlesOut?.();
      }, 300);
    }
  };

  const blowAll = () => {
    if (allOut) return;
    soundManager.playBlowCandle();
    setCandles([false, false, false]);
    setCelebrated(true);
    setTimeout(() => {
      soundManager.playCelebrationChime();
      soundManager.playMeow();
      onAllCandlesOut?.();
    }, 300);
  };

  const relight = () => {
    setCandles([true, true, true]);
    setCelebrated(false);
    soundManager.playMeow();
  };

  const isBirthday = occasion === "birthday";

  return (
    <div className={`relative flex flex-col items-center justify-center select-none ${className}`}>
      {/* Interactive Cake SVG Graphic */}
      <div className="relative w-64 h-48 sm:w-72 sm:h-52">
        <svg
          viewBox="0 0 280 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full overflow-visible drop-shadow-lg"
        >
          <defs>
            {/* Candle flame glow filter */}
            <filter id="flameGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#f59e0b" floodOpacity="0.8" />
            </filter>
            <linearGradient id="cakeBase" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor={isBirthday ? "#fde047" : "#fda4af"} />
              <stop offset="1" stopColor={isBirthday ? "#f59e0b" : "#f43f5e"} />
            </linearGradient>
            <linearGradient id="frosting" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#ffffff" />
              <stop offset="1" stopColor="#fef3c7" />
            </linearGradient>
          </defs>

          {/* Cake Stand / Plate */}
          <ellipse cx="140" cy="200" rx="110" ry="16" fill="#e2e8f0" />
          <ellipse cx="140" cy="196" rx="100" ry="12" fill="#ffffff" />

          {/* Bottom Cake Tier */}
          <rect x="55" y="130" width="170" height="55" rx="12" fill="url(#cakeBase)" />
          {/* Frosting drips on bottom tier */}
          <path
            d="M 55 142 Q 70 156 85 142 Q 100 158 115 142 Q 130 158 145 142 Q 160 158 175 142 Q 190 158 205 142 Q 215 152 225 142 L 225 130 L 55 130 Z"
            fill="url(#frosting)"
          />

          {/* Decorative Sprinkles / Hearts */}
          {isBirthday ? (
            <g>
              <circle cx="75" cy="165" r="3" fill="#ec4899" />
              <circle cx="95" cy="170" r="3" fill="#3b82f6" />
              <circle cx="120" cy="165" r="3" fill="#10b981" />
              <circle cx="150" cy="172" r="3" fill="#8b5cf6" />
              <circle cx="180" cy="165" r="3" fill="#f43f5e" />
              <circle cx="205" cy="170" r="3" fill="#06b6d4" />
            </g>
          ) : (
            <g>
              <text x="80" y="172" fontSize="12">💖</text>
              <text x="135" y="172" fontSize="12">✨</text>
              <text x="190" y="172" fontSize="12">💖</text>
            </g>
          )}

          {/* Top Cake Tier */}
          <rect x="80" y="85" width="120" height="48" rx="10" fill="url(#cakeBase)" />
          {/* Top Tier Frosting Drips */}
          <path
            d="M 80 96 Q 95 108 110 96 Q 125 108 140 96 Q 155 108 170 96 Q 185 108 200 96 L 200 85 L 80 85 Z"
            fill="url(#frosting)"
          />

          {/* --- CANDLE 1 (LEFT) --- */}
          <g transform="translate(100, 48)">
            {/* Candle Stick */}
            <rect x="-4" y="0" width="8" height="38" rx="3" fill="#38bdf8" />
            <line x1="-4" y1="8" x2="4" y2="12" stroke="#ffffff" strokeWidth="2" />
            <line x1="-4" y1="20" x2="4" y2="24" stroke="#ffffff" strokeWidth="2" />
            {/* Wick */}
            <line x1="0" y1="0" x2="0" y2="-5" stroke="#475569" strokeWidth="1.5" />

            {candles[0] ? (
              /* Lit Flame */
              <g
                onClick={(e) => {
                  e.stopPropagation();
                  blowCandle(0);
                }}
                className="cursor-pointer hover:scale-125 transition-transform"
                style={{ transformOrigin: "0px -10px" }}
              >
                <path
                  d="M 0 -22 C -6 -16, -5 -8, 0 -6 C 5 -8, 6 -16, 0 -22 Z"
                  fill="#f59e0b"
                  filter="url(#flameGlow)"
                  className="animate-[candleFlicker_0.8s_ease-in-out_infinite]"
                />
                <circle cx="0" cy="-11" r="3" fill="#fef08a" />
              </g>
            ) : (
              /* Smoke Puff */
              <path
                d="M 0 -6 C 3 -12, -3 -18, 2 -24"
                stroke="#94a3b8"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="2 3"
                className="animate-[smokeRise_1.2s_ease-out_forwards]"
              />
            )}
          </g>

          {/* --- CANDLE 2 (CENTER) --- */}
          <g transform="translate(140, 42)">
            {/* Candle Stick */}
            <rect x="-4" y="0" width="8" height="44" rx="3" fill="#ec4899" />
            <line x1="-4" y1="10" x2="4" y2="14" stroke="#ffffff" strokeWidth="2" />
            <line x1="-4" y1="24" x2="4" y2="28" stroke="#ffffff" strokeWidth="2" />
            {/* Wick */}
            <line x1="0" y1="0" x2="0" y2="-6" stroke="#475569" strokeWidth="1.5" />

            {candles[1] ? (
              /* Lit Flame */
              <g
                onClick={(e) => {
                  e.stopPropagation();
                  blowCandle(1);
                }}
                className="cursor-pointer hover:scale-125 transition-transform"
                style={{ transformOrigin: "0px -12px" }}
              >
                <path
                  d="M 0 -25 C -7 -18, -6 -9, 0 -7 C 6 -9, 7 -18, 0 -25 Z"
                  fill="#f59e0b"
                  filter="url(#flameGlow)"
                  className="animate-[candleFlicker_0.9s_ease-in-out_infinite_0.2s]"
                />
                <circle cx="0" cy="-13" r="3.5" fill="#fef08a" />
              </g>
            ) : (
              /* Smoke Puff */
              <path
                d="M 0 -7 C -3 -14, 3 -20, -1 -28"
                stroke="#94a3b8"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="2 3"
                className="animate-[smokeRise_1.2s_ease-out_forwards]"
              />
            )}
          </g>

          {/* --- CANDLE 3 (RIGHT) --- */}
          <g transform="translate(180, 48)">
            {/* Candle Stick */}
            <rect x="-4" y="0" width="8" height="38" rx="3" fill="#10b981" />
            <line x1="-4" y1="8" x2="4" y2="12" stroke="#ffffff" strokeWidth="2" />
            <line x1="-4" y1="20" x2="4" y2="24" stroke="#ffffff" strokeWidth="2" />
            {/* Wick */}
            <line x1="0" y1="0" x2="0" y2="-5" stroke="#475569" strokeWidth="1.5" />

            {candles[2] ? (
              /* Lit Flame */
              <g
                onClick={(e) => {
                  e.stopPropagation();
                  blowCandle(2);
                }}
                className="cursor-pointer hover:scale-125 transition-transform"
                style={{ transformOrigin: "0px -10px" }}
              >
                <path
                  d="M 0 -22 C -6 -16, -5 -8, 0 -6 C 5 -8, 6 -16, 0 -22 Z"
                  fill="#f59e0b"
                  filter="url(#flameGlow)"
                  className="animate-[candleFlicker_0.75s_ease-in-out_infinite_0.4s]"
                />
                <circle cx="0" cy="-11" r="3" fill="#fef08a" />
              </g>
            ) : (
              /* Smoke Puff */
              <path
                d="M 0 -6 C 3 -12, -2 -18, 1 -24"
                stroke="#94a3b8"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="2 3"
                className="animate-[smokeRise_1.2s_ease-out_forwards]"
              />
            )}
          </g>
        </svg>
      </div>

      {/* Interactive Hint & Action Buttons */}
      <div className="mt-2 text-center flex flex-col items-center gap-2">
        {!allOut ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={blowAll}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white text-xs sm:text-sm font-extrabold shadow-md active:scale-95 transition-all"
            >
              <Wind className="w-4 h-4" />
              Blow Out Candles!
            </button>
            <span className="text-[11px] text-stone-500 dark:text-stone-400">
              (or tap each flame)
            </span>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 animate-[bounce_0.6s_1]">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-black text-xs border border-emerald-500/30">
              <Sparkles className="w-3.5 h-3.5" />
              🎉 Wish Made for {receiverName}!
            </span>
            <button
              type="button"
              onClick={relight}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              Relight candles
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
