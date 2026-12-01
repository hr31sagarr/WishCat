"use client";

import React, { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { Heart, Sparkles } from "lucide-react";
import { playCelebrationChord, playHugWarmth } from "@/lib/soundEffects";
import type { EffectPreset, Occasion } from "@/types/card";

/**
 * Triggers a 60fps canvas-confetti particle burst matched to the card's chosen effect preset.
 */
export function fireCelebrationBurst(
  preset: EffectPreset,
  themeColor = "#EB6F82"
): void {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const palettes: Record<EffectPreset, string[]> = {
    confetti: [themeColor, "#FBBF24", "#FF8FA3", "#7DD3FC", "#6EE7B7"],
    hearts: ["#E11D48", "#FB7185", "#FDA4AF", themeColor, "#FFE4E6"],
    sparkles: ["#F59E0B", "#FDE68A", "#FBBF24", themeColor, "#FFFBEB"],
    paws: [themeColor, "#F4A261", "#FBBF24", "#9B86D4", "#69A988"],
  };

  const colors = palettes[preset] ?? palettes.confetti;

  try {
    if (
      (preset === "hearts" || preset === "paws" || preset === "sparkles") &&
      typeof confetti.shapeFromText === "function"
    ) {
      const symbol =
        preset === "hearts" ? "♥" : preset === "paws" ? "🐾" : "✦";
      const customShape = confetti.shapeFromText({ text: symbol, scalar: 1.8 });
      confetti({
        particleCount: 46,
        spread: 78,
        origin: { y: 0.6 },
        shapes: [customShape],
        colors,
        scalar: 1.35,
      });
      return;
    }

    confetti({
      particleCount: 55,
      angle: 60,
      spread: 58,
      origin: { x: 0.1, y: 0.65 },
      colors,
    });
    confetti({
      particleCount: 55,
      angle: 120,
      spread: 58,
      origin: { x: 0.9, y: 0.65 },
      colors,
    });
  } catch {
    // Graceful no-op in headless/restricted canvas environments
  }
}

interface InteractiveOccasionWidgetProps {
  occasion: Occasion | string;
  effectPreset: EffectPreset;
  themeColor: string;
  receiverName: string;
}

const HUG_AFFIRMATIONS = [
  "Wrapping you in the biggest, warmest virtual hug!",
  "You are cherished more than words could ever fit on paper.",
  "Keeping you close in my heart today & always!",
  "Whenever you miss me, come back and squeeze this heart again.",
];

const WISH_AFFIRMATIONS = [
  "So endlessly proud of everything you are!",
  "May gentle magic follow every step you take!",
  "Sending a sky full of bright wishes just for you!",
  "Here is to smiles that linger long after today!",
];

/**
 * Heartfelt interactive keepsake widget:
 * - Love & Anniversary: "Hold to Feel a Virtual Hug" heart meter + glowing affirmations
 * - Celebration: "Release a Wish Lantern" sky-lantern release animation
 */
export default function InteractiveOccasionWidget({
  occasion,
  effectPreset,
  themeColor,
  receiverName,
}: InteractiveOccasionWidgetProps) {
  const isRomantic = occasion === "love" || occasion === "anniversary";

  // Virtual Hug state (romantic)
  const [hugProgress, setHugProgress] = useState(0);
  const [hugCount, setHugCount] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const holdTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const hugProgressRef = useRef(0);
  const hugResetTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stepSoundRef = useRef(0);

  // Wish Lantern state (general celebration)
  const [lanterns, setLanterns] = useState<number[]>([]);
  const [wishCount, setWishCount] = useState(0);

  useEffect(() => {
    return () => {
      if (holdTimerRef.current) clearInterval(holdTimerRef.current);
      if (hugResetTimeoutRef.current) clearTimeout(hugResetTimeoutRef.current);
    };
  }, []);

  const updateHugProgress = (value: number) => {
    hugProgressRef.current = value;
    setHugProgress(value);
  };

  const completeHug = () => {
    if (holdTimerRef.current) {
      clearInterval(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    if (hugResetTimeoutRef.current) {
      clearTimeout(hugResetTimeoutRef.current);
    }
    setIsHolding(false);
    updateHugProgress(100);
    setHugCount((c) => c + 1);
    playCelebrationChord();
    fireCelebrationBurst(
      effectPreset === "confetti" ? "hearts" : effectPreset,
      themeColor
    );
    hugResetTimeoutRef.current = setTimeout(() => updateHugProgress(0), 1400);
  };

  const startHold = () => {
    if (holdTimerRef.current) clearInterval(holdTimerRef.current);
    if (hugResetTimeoutRef.current) {
      clearTimeout(hugResetTimeoutRef.current);
      hugResetTimeoutRef.current = null;
    }
    setIsHolding(true);
    stepSoundRef.current = Math.floor(hugProgressRef.current / 25);
    playHugWarmth(stepSoundRef.current);

    holdTimerRef.current = setInterval(() => {
      const next = Math.min(100, hugProgressRef.current + 8);
      const noteStep = Math.floor(next / 25);
      if (noteStep > stepSoundRef.current && next < 100) {
        stepSoundRef.current = noteStep;
        playHugWarmth(noteStep);
      }
      if (next >= 100) {
        completeHug();
      } else {
        updateHugProgress(next);
      }
    }, 85);
  };

  const stopHold = () => {
    if (holdTimerRef.current) {
      clearInterval(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    setIsHolding(false);
    const current = hugProgressRef.current;
    if (current > 0 && current < 100) {
      // Quick tap accessibility: boost by 30% so short clicks also feel rewarding
      const boosted = Math.min(100, current + 30);
      if (boosted >= 100) {
        completeHug();
      } else {
        updateHugProgress(boosted);
      }
    }
  };

  const releaseLantern = () => {
    const id = Date.now() + Math.random();
    setLanterns((prev) => [...prev.slice(-5), id]);
    setWishCount((c) => c + 1);
    playHugWarmth(wishCount % 5);
    if ((wishCount + 1) % 3 === 0) {
      playCelebrationChord();
    }
    fireCelebrationBurst(effectPreset, themeColor);
    setTimeout(() => {
      setLanterns((prev) => prev.filter((item) => item !== id));
    }, 3000);
  };

  if (isRomantic) {
    const affirmation =
      hugCount > 0
        ? HUG_AFFIRMATIONS[(hugCount - 1) % HUG_AFFIRMATIONS.length]
        : `Press & hold (or tap) the glowing heart to send ${receiverName} a cozy virtual hug.`;

    return (
      <div
        className="relative overflow-hidden rounded-3xl border p-6 sm:p-8 text-center transition-all select-none"
        style={{
          background: `radial-gradient(circle at 50% 35%, ${themeColor}${
            isHolding ? "24" : "12"
          }, #fff9f5 80%)`,
          borderColor: `${themeColor}35`,
        }}
      >
        <span
          className="text-[11px] font-bold uppercase tracking-[0.2em]"
          style={{ color: themeColor }}
        >
          ♥ Virtual Hug Keepsake ♥
        </span>

        <h3 className="font-display text-2xl text-[#3b2624] mt-1">
          {hugCount > 0
            ? `Sending Endless Love to ${receiverName}`
            : `A Warm Hug Waiting for ${receiverName}`}
        </h3>

        <p className="text-sm text-[#7c635e] mt-1.5 max-w-md mx-auto min-h-[40px]">
          {affirmation}
        </p>

        {/* Interactive Hug Heart Button with Progress Ring */}
        <div className="my-5 flex flex-col items-center gap-3">
          <button
            type="button"
            onPointerDown={startHold}
            onPointerUp={stopHold}
            onPointerLeave={() => {
              if (isHolding) stopHold();
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                completeHug();
              }
            }}
            aria-label="Press and hold for a virtual hug"
            className={`relative w-24 h-24 rounded-full flex items-center justify-center transition-transform cursor-pointer focus:outline-none ${
              isHolding ? "scale-110" : "hover:scale-105 active:scale-95"
            }`}
            style={{
              backgroundColor: "#ffffff",
              boxShadow: `0 12px 30px ${themeColor}${isHolding ? "55" : "28"}`,
            }}
          >
            {/* Progress Conic Halo */}
            <div
              className="absolute inset-0 rounded-full p-1.5 transition-all"
              style={{
                background: `conic-gradient(${themeColor} ${hugProgress * 3.6}deg, ${themeColor}22 0deg)`,
              }}
            >
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                <Heart
                  className={`w-10 h-10 transition-transform ${
                    isHolding ? "scale-115" : ""
                  }`}
                  style={{ color: themeColor }}
                  fill={hugProgress > 0 || hugCount > 0 ? themeColor : `${themeColor}33`}
                />
              </div>
            </div>
          </button>

          <span className="text-xs font-bold text-[#7c635e]">
            {isHolding
              ? `Warming up... ${hugProgress}%`
              : hugCount > 0
                ? `${hugCount} warm ${hugCount === 1 ? "hug" : "hugs"} felt ♥ Tap or hold again`
                : "Hold or tap the heart to feel the hug"}
          </span>
        </div>
      </div>
    );
  }

  const wishNote =
    wishCount > 0
      ? WISH_AFFIRMATIONS[(wishCount - 1) % WISH_AFFIRMATIONS.length]
      : `Tap below to send a glowing wish lantern into the sky for ${receiverName}!`;

  return (
    <div
      className="relative overflow-hidden rounded-3xl border p-6 sm:p-8 text-center transition-all"
      style={{
        background: `radial-gradient(circle at 50% 30%, ${themeColor}14, #fff9f5 80%)`,
        borderColor: `${themeColor}35`,
      }}
    >
      {/* Rising Floating Wish Lanterns */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {lanterns.map((id, idx) => (
          <div
            key={id}
            className="animate-lantern-rise absolute bottom-4 text-2xl"
            style={{
              left: `${20 + ((idx * 17) % 60)}%`,
            }}
            aria-hidden="true"
          >
            🏮
          </div>
        ))}
      </div>

      <div className="relative z-10">
        <div
          className="inline-flex items-center justify-center w-12 h-12 rounded-2xl mb-3 shadow-sm bg-white border border-[#f1ddd6]"
        >
          <Sparkles className="w-6 h-6" style={{ color: themeColor }} />
        </div>

        <h3 className="font-display text-2xl text-[#3b2624]">
          {wishCount > 0
            ? `Cheers to You, ${receiverName}!`
            : `Release a Wish Lantern for ${receiverName}`}
        </h3>
        <p className="text-sm text-[#7c635e] mt-1.5 max-w-md mx-auto">
          {wishNote}
        </p>

        <button
          type="button"
          onClick={releaseLantern}
          className="mt-5 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white shadow-sm hover:opacity-95 transition-all btn-press cursor-pointer"
          style={{ backgroundColor: themeColor }}
        >
          <Sparkles className="w-4 h-4" />
          {wishCount > 0
            ? `Send Another Wish (${wishCount} glowing)`
            : "Send a Wish Lantern"}
        </button>
      </div>
    </div>
  );
}
