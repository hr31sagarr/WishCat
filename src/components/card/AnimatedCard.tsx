"use client";

import React, { useState } from "react";
import { CatRenderer } from "@/components/cats/CatRenderer";
import { FrameRenderer } from "@/components/frames/FrameRenderer";
import { ConfettiBurst } from "./ConfettiBurst";
import { SoundToggle } from "./SoundToggle";
import { InteractiveCake } from "./InteractiveCake";
import { CrazyEffects } from "./CrazyEffects";
import { soundManager } from "@/lib/audio";
import { CatId, FrameId, Occasion, Relation, Tone } from "@/types/card";
import { CAT_CHARACTERS, TONES } from "@/lib/constants";
import { Sparkles, Heart, Gift } from "lucide-react";

interface AnimatedCardProps {
  card: {
    id?: string;
    occasion: Occasion;
    receiver_name: string;
    relation: Relation;
    age_or_years?: number | null;
    message: string;
    tone: Tone;
    cat_id: CatId;
    frame_id: FrameId;
    photo_path?: string | null;
    photo_paths?: string[];
  };
  initiallyOpen?: boolean;
  interactive?: boolean;
}

export function AnimatedCard({
  card,
  initiallyOpen = false,
  interactive = true,
}: AnimatedCardProps) {
  const [isOpen, setIsOpen] = useState(initiallyOpen);
  const [burstKey, setBurstKey] = useState(0);

  const catMeta = CAT_CHARACTERS.find((c) => c.id === card.cat_id) || CAT_CHARACTERS[0];
  const toneMeta = TONES.find((t) => t.id === card.tone) || TONES[0];

  const handleOpen = () => {
    if (isOpen) return;
    setIsOpen(true);
    setBurstKey((prev) => prev + 1);

    // Auto-start the theme song on unwrap
    soundManager.playThemeSong(card.occasion === "birthday" ? "birthday" : "love");

    if (card.cat_id === "party") {
      soundManager.playCelebrationChime();
    } else if (card.cat_id === "sleepy") {
      soundManager.playPurr();
      setTimeout(() => soundManager.playMeow(), 400);
    } else {
      soundManager.playMeow();
    }
  };

  const handleCandlesBlown = () => {
    setBurstKey((prev) => prev + 1);
  };

  return (
    <div className="w-full max-w-md mx-auto relative select-none">
      {/* Sound Toggle top-right */}
      <div className="absolute -top-12 right-2 z-20">
        <SoundToggle />
      </div>

      {isOpen && <ConfettiBurst occasion={card.occasion} triggerKey={burstKey} />}

      {/* UNOPENED ENVELOPE / GIFT STATE */}
      {!isOpen && interactive ? (
        <div
          onClick={handleOpen}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") handleOpen();
          }}
          className="cursor-pointer group relative overflow-hidden rounded-3xl bg-gradient-to-b from-amber-400 via-orange-400 to-rose-400 p-1 shadow-2xl transition-all duration-300 hover:scale-[1.02] active:scale-98"
        >
          <div className="rounded-[22px] bg-stone-900/90 backdrop-blur-md p-8 text-center text-white flex flex-col items-center">
            {/* Animated envelope / Cat teaser */}
            <div className="relative mb-6">
              <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-amber-500 to-pink-500 flex items-center justify-center shadow-lg group-hover:rotate-6 transition-transform">
                <Gift className="w-12 h-12 text-white animate-bounce" />
              </div>
              <span className="absolute -bottom-2 -right-2 bg-pink-600 text-xs px-2.5 py-0.5 rounded-full font-bold shadow-md animate-pulse">
                Special Delivery!
              </span>
            </div>

            <h2 className="text-2xl font-black tracking-tight mb-2">
              For {card.receiver_name}
            </h2>
            <p className="text-sm text-stone-300 mb-6 max-w-xs leading-relaxed">
              {catMeta.name} has arrived with an animated {card.occasion} surprise and a cake!
            </p>

            <button
              type="button"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white text-stone-900 font-extrabold text-base shadow-xl group-hover:bg-amber-100 transition-colors"
            >
              <Sparkles className="w-5 h-5 text-amber-500" />
              Tap to Unwrap Wish
            </button>
          </div>
        </div>
      ) : (
        /* OPENED ANIMATED CARD */
        <div
          id="wishcat-card-export"
          className="relative rounded-3xl overflow-hidden bg-gradient-to-b from-amber-100/70 via-stone-50 to-orange-100/70 dark:from-stone-900 dark:via-stone-850 dark:to-neutral-900 border-2 border-amber-200/80 dark:border-stone-700 shadow-2xl p-5 sm:p-6 transition-all"
        >
          {/* Crazy Visual Effects (Balloons/Hearts & Music Player Bar) */}
          <CrazyEffects occasion={card.occasion} interactive={interactive} />

          {/* Header Occasion Banner */}
          <div className="flex items-center justify-between mb-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-orange-500/15 text-orange-600 dark:text-orange-400 border border-orange-500/20">
              <span>{card.occasion === "birthday" ? "🎂 Birthday Wish" : "💖 Anniversary Wish"}</span>
            </div>
            <div className="text-xs font-medium text-stone-500 dark:text-stone-400 flex items-center gap-1">
              <span>{toneMeta.emoji} {toneMeta.label}</span>
            </div>
          </div>

          {/* Cat Delivery Mascot */}
          <div className="flex flex-col items-center justify-center my-2">
            <CatRenderer
              catId={card.cat_id}
              className="w-40 h-40 sm:w-44 sm:h-44"
              isAnimated={true}
              interactive={true}
            />
            <p className="text-[11px] font-semibold tracking-wider uppercase text-amber-600 dark:text-amber-400 mt-1">
              Delivered by {catMeta.name}
            </p>
          </div>

          {/* Personalized Message Bubble */}
          <div className="relative my-4 p-4 sm:p-5 rounded-2xl bg-white/90 dark:bg-stone-800/90 backdrop-blur-sm border border-stone-200 dark:border-stone-700 shadow-sm text-stone-800 dark:text-stone-100">
            <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-0 h-0 border-x-8 border-x-transparent border-b-8 border-b-white/90 dark:border-b-stone-800/90" />
            <p className="text-base sm:text-lg font-medium leading-relaxed italic text-center font-sans">
              &ldquo;{card.message}&rdquo;
            </p>
          </div>

          {/* INTERACTIVE CAKE & BLOWABLE CANDLES */}
          <div className="my-5 p-3 rounded-2xl bg-amber-500/5 dark:bg-amber-500/10 border border-amber-500/20">
            <InteractiveCake
              occasion={card.occasion}
              receiverName={card.receiver_name}
              onAllCandlesOut={handleCandlesBlown}
            />
          </div>

          {/* Framed Photos (Multi-Photo Carousel/Gallery) */}
          <div className="max-w-[260px] mx-auto my-3">
            <FrameRenderer
              frameId={card.frame_id}
              photoUrl={card.photo_path}
              photoUrls={card.photo_paths}
              receiverName={card.receiver_name}
              occasion={card.occasion}
            >
              {card.age_or_years && (
                <span className="inline-block mt-1 text-xs font-semibold px-2 py-0.5 rounded-md bg-stone-100 dark:bg-stone-700 text-stone-600 dark:text-stone-300">
                  {card.occasion === "birthday"
                    ? `Level ${card.age_or_years}`
                    : `${card.age_or_years} Golden Years`}
                </span>
              )}
            </FrameRenderer>
          </div>

          {/* Watermark / Brand stamp */}
          <div className="mt-4 pt-3 border-t border-stone-200/60 dark:border-stone-700/60 flex items-center justify-center gap-1.5 text-[11px] text-stone-400 dark:text-stone-500 font-medium">
            <span>Made with</span>
            <Heart className="w-3 h-3 text-rose-500 fill-rose-500 inline" />
            <span>via WishCat</span>
          </div>
        </div>
      )}
    </div>
  );
}
