"use client";

import React, { useState } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import { soundManager } from "@/lib/audio";
import { Sparkles, Flame, Heart, RefreshCw, ArrowRight } from "lucide-react";

export function HeroInteractiveCardPreview() {
  const [isOpen, setIsOpen] = useState(false);
  const [candleBlown, setCandleBlown] = useState(false);
  const [wishMade, setWishMade] = useState(false);

  const handleOpen = () => {
    soundManager.playCelebrationChime();
    soundManager.playMeow();
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#f59e0b", "#fbbf24", "#fb7185", "#f43f5e", "#ffffff"],
    });
    setIsOpen(true);
  };

  const handleBlowCandle = () => {
    if (candleBlown) return;
    soundManager.playBlowCandle();
    soundManager.playCelebrationChime();
    setCandleBlown(true);
    setWishMade(true);
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.55 },
      colors: ["#fbbf24", "#fb7185", "#ffffff"],
    });
  };

  const handleReset = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsOpen(false);
    setCandleBlown(false);
    setWishMade(false);
  };

  return (
    <div className="w-full max-w-xl mx-auto my-8 relative">
      {/* Radiant Loving Glow Halo */}
      <div className="absolute -inset-2 rounded-[36px] bg-gradient-to-r from-rose-500/40 via-purple-500/30 to-amber-400/40 blur-2xl opacity-80 group-hover:opacity-100 transition duration-1000 -z-10" />

      {/* Frame Container - Velvet Royal Midnight */}
      <div className="relative rounded-[30px] bg-gradient-to-b from-[#1c1130]/95 via-[#130b24]/95 to-[#0b0617]/95 border-2 border-pink-500/35 shadow-[0_0_50px_rgba(244,63,94,0.2)] p-5 sm:p-7 overflow-hidden text-left">
        {/* Top Indicator Bar */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-pink-500/20 text-xs">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500" />
            </span>
            <span className="font-bold text-rose-300 tracking-wider uppercase text-[11px] flex items-center gap-1.5">
              <span>💖</span> Live Interactive Card Demo
            </span>
          </div>

          <div className="flex items-center gap-2">
            {isOpen && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-[11px] text-pink-300 hover:text-white transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Re-seal</span>
              </button>
            )}
            <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-pink-500/15 text-pink-200 border border-pink-500/30 font-semibold">
              🕛 Midnight Lock Active
            </span>
          </div>
        </div>

        {/* ── UNOPENED ENVELOPE STATE ── */}
        {!isOpen ? (
          <div
            onClick={handleOpen}
            className="group cursor-pointer select-none rounded-2xl bg-gradient-to-br from-[#2a133d] via-[#1f0e2f] to-[#140822] border-2 border-pink-400/40 p-6 sm:p-9 flex flex-col items-center text-center relative overflow-hidden transition-all duration-300 hover:border-pink-300 hover:shadow-[0_0_35px_rgba(244,63,94,0.35)] hover:-translate-y-1.5"
          >
            {/* Soft Romantic Satin Sheen */}
            <div className="absolute inset-0 bg-gradient-to-tr from-rose-500/10 via-transparent to-amber-500/10 pointer-events-none" />

            {/* Envelope Flap Lines */}
            <div className="absolute top-0 inset-x-0 h-28 pointer-events-none opacity-50">
              <svg viewBox="0 0 400 120" fill="none" className="w-full h-full">
                <path d="M0 0 L200 100 L400 0" stroke="rgba(244, 63, 94, 0.45)" strokeWidth="2" />
              </svg>
            </div>

            {/* Ribbon Decoration */}
            <div className="absolute top-0 w-8 h-full bg-gradient-to-b from-rose-500/20 via-pink-500/25 to-rose-500/20 pointer-events-none border-x border-pink-400/30" />

            {/* Glowing Wax Seal Medallion */}
            <div className="relative my-4 z-10">
              <div className="w-20 h-20 sm:w-22 sm:h-22 rounded-full bg-gradient-to-br from-rose-600 via-pink-600 to-rose-800 border-2 border-amber-300 shadow-[0_0_25px_rgba(244,63,94,0.6)] flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                <span className="text-3xl sm:text-4xl filter drop-shadow">🐱</span>
              </div>
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-[9px] font-black tracking-widest uppercase px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-300 to-rose-300 text-stone-950 shadow-lg">
                Break Seal ✨
              </span>
            </div>

            {/* Recipient Letter Details */}
            <div className="mt-4 space-y-1 z-10">
              <div className="inline-flex items-center gap-1 text-[11px] font-bold text-pink-300 uppercase tracking-widest">
                <span>💌</span> Private Birthday Keepsake
              </div>
              <h3 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
                For Sarah <span className="text-rose-400">❤️</span>
              </h3>
              <p className="text-xs text-pink-200/80 font-light max-w-xs mx-auto pt-1 leading-relaxed">
                Protected with love by Sir Bouncelot. Tap the glowing seal to unwrap the midnight surprise!
              </p>
            </div>

            {/* Action Button Badge */}
            <div className="mt-6 z-10 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 text-white text-xs font-bold shadow-lg shadow-rose-500/40 group-hover:scale-105 transition-all">
              <Sparkles className="w-4 h-4 text-white animate-spin" style={{ animationDuration: "6s" }} />
              <span>Tap to Open Your Birthday Wish</span>
            </div>
          </div>
        ) : (
          /* ── REVEALED CARD EXPERIENCE ── */
          <div className="space-y-5 animate-[fadeIn_0.4s_ease-out]">
            {/* Cinematic Greeting Header */}
            <div className="text-center py-2">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-rose-500/20 via-pink-500/20 to-amber-500/20 border border-pink-400/40 text-pink-200 text-xs font-semibold mb-2 shadow-sm">
                <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400 animate-pulse" />
                <span>Today is Sarah&apos;s Special Day! 🎂</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
                Happy Birthday, <span className="loving-gradient-text">Sarah!</span>
              </h3>
            </div>

            {/* Interactive Cake Showcase */}
            <div
              onClick={handleBlowCandle}
              className={`p-6 rounded-2xl border-2 transition-all cursor-pointer text-center relative select-none ${
                candleBlown
                  ? "bg-[#180f28] border-pink-500/30"
                  : "bg-gradient-to-b from-[#241238] via-[#1a0e2a] to-[#12081e] border-pink-400/50 shadow-xl shadow-rose-500/20 hover:border-pink-300 hover:scale-[1.01]"
              }`}
            >
              {/* Candle Flame / Smoke */}
              <div className="flex flex-col items-center mb-1">
                {!candleBlown ? (
                  <div className="flex items-center justify-center gap-2 animate-bounce">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400 blur-xs" />
                    <Flame className="w-7 h-7 text-amber-400 fill-amber-400 animate-pulse drop-shadow-[0_0_12px_rgba(251,191,36,0.8)]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400 blur-xs" />
                  </div>
                ) : (
                  <div className="flex items-center justify-center text-xs font-bold text-pink-300 py-1 gap-1.5">
                    <span>💨</span>
                    <span className="loving-gradient-text font-black text-sm">Wish Granted! ✨</span>
                  </div>
                )}
                {/* Cake Icon */}
                <div className="text-5xl sm:text-6xl mt-1 filter drop-shadow-[0_8px_16px_rgba(244,63,94,0.3)]">
                  🎂
                </div>
              </div>

              {/* Callout */}
              <div className="mt-2 space-y-1">
                <p className="text-sm font-serif font-bold text-white">
                  {!candleBlown ? "Tap the cake to blow out your candles! 🕯️" : "Celebrating 25 wonderful years of you! 🎉"}
                </p>
                <p className="text-xs text-pink-200/70 font-light">
                  {!candleBlown ? "Close your eyes & make a secret wish first..." : "Your wish has been launched into the stars ✨"}
                </p>
              </div>
            </div>

            {/* Handwritten Style Letter Card */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-[#201133] to-[#140b22] border border-pink-500/25 text-left relative shadow-inner">
              <span className="text-rose-400/35 font-serif text-4xl absolute top-2 left-3 select-none leading-none">
                “
              </span>
              <p className="text-xs sm:text-sm font-serif italic text-pink-100 leading-relaxed pl-5 pr-2">
                May this year bring you endless spontaneous laughs, pure happiness,
                and big dreams fulfilled. You make life so much brighter just by being in it!
              </p>
              <div className="mt-4 pt-3 border-t border-pink-500/15 flex items-center justify-between text-xs">
                <span className="text-pink-300 font-medium">With all my love, Maya 💕</span>
                <span className="text-amber-300 font-semibold">October 25</span>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="pt-2 flex items-center justify-between gap-3">
              <Link
                href="/create/birthday"
                className="flex-1 flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 text-white font-bold text-xs sm:text-sm shadow-xl shadow-rose-500/30 hover:scale-[1.02] active:scale-98 transition-all"
              >
                <span>Make a Card Like This</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </Link>
              <Link
                href="/c/demo"
                className="py-3.5 px-4 rounded-2xl bg-[#1d1230] hover:bg-[#25173e] border border-pink-500/30 text-pink-200 text-xs font-semibold transition-colors"
              >
                Full Screen
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
