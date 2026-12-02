"use client";

import React, { useState, useEffect } from "react";
import { Sparkles, Heart, Stars } from "lucide-react";

interface HeroCinematicIntroProps {
  receiverName: string;
  occasion: string;
  onScrollToWish?: () => void;
}

export function HeroCinematicIntro({
  receiverName,
  occasion,
  onScrollToWish,
}: HeroCinematicIntroProps) {
  const [phase, setPhase] = useState<"intro" | "reveal">("intro");

  useEffect(() => {
    const timer = setTimeout(() => {
      setPhase("reveal");
    }, 2400);
    return () => clearTimeout(timer);
  }, []);

  const isBirthday = occasion === "birthday";

  return (
    <div className="relative w-full max-w-2xl mx-auto text-center px-4 py-8 sm:py-14 select-none overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 rounded-full bg-gradient-to-tr from-amber-500/10 via-rose-500/10 to-purple-500/10 blur-3xl pointer-events-none" />

      {/* Floating Sparkles & Dust Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <span className="absolute top-6 left-[15%] text-amber-400/40 text-xs sm:text-sm animate-pulse">✦</span>
        <span className="absolute top-16 right-[20%] text-rose-400/40 text-xs animate-ping">✧</span>
        <span className="absolute bottom-8 left-[25%] text-purple-400/30 text-base animate-pulse">✦</span>
        <span className="absolute bottom-12 right-[18%] text-amber-300/40 text-xs animate-pulse">✧</span>
      </div>

      {phase === "intro" ? (
        /* Cinematic Prelude */
        <div className="flex flex-col items-center justify-center min-h-[160px] animate-[fadeIn_0.8s_ease-out]">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 dark:bg-amber-400/10 border border-amber-500/20 text-amber-700 dark:text-amber-300 text-xs font-bold tracking-widest uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>A Moment For You</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-normal italic tracking-tight text-stone-800 dark:text-stone-100 leading-tight mb-2">
            Today isn&apos;t just another day...
          </h2>
          <p className="font-sans text-sm sm:text-base text-stone-500 dark:text-stone-400 font-medium">
            Today is <span className="font-bold text-amber-600 dark:text-amber-400">YOUR</span> day. ✨
          </p>
        </div>
      ) : (
        /* Grand Reveal */
        <div className="flex flex-col items-center justify-center min-h-[160px] animate-[fadeIn_1s_ease-out]">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/10 dark:bg-rose-400/10 border border-rose-500/20 text-rose-700 dark:text-rose-300 text-xs font-bold tracking-widest uppercase mb-3">
            <Stars className="w-3.5 h-3.5 text-rose-500" />
            <span>{isBirthday ? "Birthday Celebration" : "Anniversary Celebration"}</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-normal tracking-tight text-stone-900 dark:text-white leading-[1.1] mb-3">
            {isBirthday ? "Happy Birthday," : "Happy Anniversary,"}{" "}
            <span className="italic gold-gradient-text block sm:inline font-bold">
              {receiverName}
            </span>
          </h1>

          <p className="font-sans text-xs sm:text-sm text-stone-600 dark:text-stone-300 max-w-md mx-auto leading-relaxed mb-4">
            Delivered with gentle purrs, warm memories, and heartfelt love. A magical surprise awaits below.
          </p>
        </div>
      )}
    </div>
  );
}
