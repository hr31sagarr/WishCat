"use client";

import React, { useMemo, useState } from "react";
import { RotateCcw, Sparkles, Wind } from "lucide-react";
import { playCandleBlow, playCelebrationChord } from "@/lib/soundEffects";
import type { EffectPreset } from "@/types/card";
import { fireCelebrationBurst } from "./CelebrationEffects";

interface InteractiveCakeProps {
  receiverName: string;
  ageOrYears?: number | null;
  themeColor: string;
  effectPreset: EffectPreset;
}

/**
 * Interactive layered birthday cake with flickering candles that recipients
 * can tap individually or blow out all at once to make a wish.
 */
export default function InteractiveCake({
  receiverName,
  ageOrYears,
  themeColor,
  effectPreset,
}: InteractiveCakeProps) {
  const candleCount = useMemo(() => {
    if (!ageOrYears || ageOrYears < 1) return 5;
    return Math.min(Math.max(ageOrYears, 3), 9);
  }, [ageOrYears]);

  const [litCandles, setLitCandles] = useState<boolean[]>(() =>
    Array.from({ length: candleCount }, () => true)
  );
  const [wishMade, setWishMade] = useState(false);

  const litRemaining = litCandles.filter(Boolean).length;

  const extinguishOne = (index: number) => {
    if (!litCandles[index]) return;
    playCandleBlow();
    setLitCandles((prev) => {
      const next = [...prev];
      next[index] = false;
      const anyLeft = next.some(Boolean);
      if (!anyLeft) {
        setWishMade(true);
        playCelebrationChord();
        fireCelebrationBurst(effectPreset, themeColor);
      }
      return next;
    });
  };

  const blowAll = () => {
    if (litRemaining === 0) return;
    playCandleBlow();
    setLitCandles(Array.from({ length: candleCount }, () => false));
    setWishMade(true);
    setTimeout(() => {
      playCelebrationChord();
      fireCelebrationBurst(effectPreset, themeColor);
    }, 180);
  };

  const relight = () => {
    setLitCandles(Array.from({ length: candleCount }, () => true));
    setWishMade(false);
  };

  return (
    <div
      className="rounded-3xl border p-5 sm:p-7 text-center transition-colors"
      style={{
        backgroundColor: `${themeColor}0D`,
        borderColor: `${themeColor}33`,
      }}
    >
      <div className="flex items-center justify-center gap-2 mb-1">
        <span
          className="text-[11px] font-bold uppercase tracking-[0.2em]"
          style={{ color: themeColor }}
        >
          {ageOrYears ? `Celebrating ${ageOrYears} Wonderful Years` : "Birthday Wish Ritual"}
        </span>
      </div>

      <h3 className="font-display text-2xl text-[#3b2624]">
        {wishMade
          ? `Happy Birthday, ${receiverName}!`
          : "Make a quiet wish & blow out the candles"}
      </h3>
      <p className="text-xs sm:text-sm text-[#7c635e] mt-1">
        {wishMade
          ? "Your wish is floating across the clouds with lots of love!"
          : `Tap each candle gently or press below (${litRemaining} glowing)`}
      </p>

      {/* Cake Illustration Stage */}
      <div className="mt-7 mb-5 flex flex-col items-center select-none">
        {/* Candles Row */}
        <div className="flex items-end justify-center gap-2.5 sm:gap-3.5 mb-[-6px] z-10 px-4">
          {litCandles.map((isLit, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => extinguishOne(idx)}
              aria-label={isLit ? `Blow out candle ${idx + 1}` : `Candle ${idx + 1} extinguished`}
              className="group relative flex flex-col items-center cursor-pointer focus:outline-none"
            >
              {/* Flame or Smoke */}
              <div className="relative h-6 w-5">
                {isLit ? (
                  <div
                    className="animate-flame absolute left-1/2 bottom-0 w-3.5 h-5 rounded-full"
                    style={{
                      background:
                        "radial-gradient(circle at 50% 72%, #FFFBEB 0%, #FBBF24 45%, #F97316 85%, transparent 100%)",
                      boxShadow: "0 0 12px rgba(251, 191, 36, 0.75)",
                    }}
                  />
                ) : (
                  <div className="animate-smoke absolute left-1/2 bottom-0 w-2.5 h-2.5 rounded-full bg-stone-400/50 blur-[1px]" />
                )}
              </div>

              {/* Wick */}
              <div className="w-[2px] h-1.5 bg-[#3B2F2F]" />

              {/* Striped Candle Body */}
              <div
                className="w-2.5 sm:w-3 h-10 sm:h-11 rounded-t-sm border border-black/10 transition-transform group-hover:-translate-y-0.5"
                style={{
                  background:
                    idx % 2 === 0
                      ? `repeating-linear-gradient(-45deg, ${themeColor}, ${themeColor} 4px, #FFFFFF 4px, #FFFFFF 8px)`
                      : `repeating-linear-gradient(-45deg, #F59E0B, #F59E0B 4px, #FFFBEB 4px, #FFFBEB 8px)`,
                }}
              />
            </button>
          ))}
        </div>

        {/* Tiered Cake Body */}
        <div className="relative w-56 sm:w-64">
          {/* Top Tier */}
          <div
            className="mx-auto w-40 sm:w-44 h-12 rounded-t-2xl relative overflow-hidden border border-black/5 shadow-sm"
            style={{ backgroundColor: "#FFF5E4" }}
          >
            {/* Frosting drip */}
            <div
              className="h-5 w-full rounded-b-xl opacity-90"
              style={{ backgroundColor: themeColor }}
            />
            {/* Sprinkles */}
            <div className="flex justify-around px-4 mt-2 opacity-80">
              <span className="w-1.5 h-1 rounded-full bg-amber-400 rotate-12" />
              <span className="w-1.5 h-1 rounded-full bg-rose-400 -rotate-12" />
              <span className="w-1.5 h-1 rounded-full bg-sky-400 rotate-45" />
              <span className="w-1.5 h-1 rounded-full bg-emerald-400 -rotate-45" />
            </div>
          </div>

          {/* Bottom Tier */}
          <div
            className="mx-auto w-52 sm:w-60 h-14 rounded-t-xl rounded-b-md relative overflow-hidden border border-black/5 shadow-md"
            style={{ backgroundColor: "#FCEAD2" }}
          >
            <div
              className="h-4 w-full opacity-85"
              style={{ backgroundColor: `${themeColor}CC` }}
            />
            {ageOrYears && (
              <div className="absolute inset-x-0 bottom-1.5 text-center">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/85 text-[11px] font-bold text-[#1b1917] shadow-xs">
                  {ageOrYears}
                </span>
              </div>
            )}
          </div>

          {/* Cake Stand Plate */}
          <div className="mx-auto w-60 sm:w-72 h-3 rounded-full bg-gradient-to-b from-[#EDE7DD] to-[#D8CFC0] shadow-md" />
          <div className="mx-auto w-16 h-2.5 bg-[#DFD6C7] rounded-b-lg" />
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-3">
        {!wishMade ? (
          <button
            type="button"
            onClick={blowAll}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white shadow-sm hover:opacity-95 transition-all btn-press cursor-pointer"
            style={{ backgroundColor: themeColor }}
          >
            <Wind className="w-4 h-4" />
            Blow Out Candles
          </button>
        ) : (
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <span
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold bg-white border shadow-xs"
              style={{ color: themeColor, borderColor: `${themeColor}33` }}
            >
              <Sparkles className="w-4 h-4" />
              Wish Granted!
            </span>
            <button
              type="button"
              onClick={relight}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-[#7c635e] bg-white border border-[#f1ddd6] hover:bg-[#fff9f5] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Relight
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
