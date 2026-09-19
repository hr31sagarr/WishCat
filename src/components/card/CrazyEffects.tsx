"use client";

import React, { useState } from "react";
import { Occasion } from "@/types/card";
import { soundManager } from "@/lib/audio";
import { Music, Volume2, Sparkles } from "lucide-react";

interface CrazyEffectsProps {
  occasion: Occasion;
  interactive?: boolean;
}

export function CrazyEffects({ occasion, interactive = true }: CrazyEffectsProps) {
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [hornActive, setHornActive] = useState(false);

  const isBirthday = occasion === "birthday";

  const handleToggleSong = () => {
    const theme = isBirthday ? "birthday" : "love";
    if (isPlayingMusic) {
      soundManager.stopMelody();
      setIsPlayingMusic(false);
    } else {
      soundManager.playThemeSong(theme);
      setIsPlayingMusic(true);
    }
  };

  const handlePartyHorn = () => {
    setHornActive(true);
    soundManager.playPartyHorn();
    setTimeout(() => setHornActive(false), 500);
  };

  return (
    <div className="relative w-full pointer-events-none select-none">
      {/* --- FLOATING BALLOONS (FOR BIRTHDAY) --- */}
      {isBirthday ? (
        <div className="absolute -top-10 left-0 right-0 h-28 overflow-hidden pointer-events-none">
          <div className="relative w-full h-full">
            {/* Balloon 1 */}
            <span
              className="absolute left-[8%] text-3xl animate-[floatBalloon1_4s_ease-in-out_infinite]"
              style={{ animationDelay: "0s" }}
            >
              🎈
            </span>
            {/* Balloon 2 */}
            <span
              className="absolute left-[30%] text-2xl animate-[floatBalloon2_5s_ease-in-out_infinite]"
              style={{ animationDelay: "1s" }}
            >
              🎈
            </span>
            {/* Balloon 3 */}
            <span
              className="absolute right-[28%] text-3xl animate-[floatBalloon1_4.5s_ease-in-out_infinite]"
              style={{ animationDelay: "2s" }}
            >
              🎉
            </span>
            {/* Balloon 4 */}
            <span
              className="absolute right-[8%] text-2xl animate-[floatBalloon2_4.8s_ease-in-out_infinite]"
              style={{ animationDelay: "0.5s" }}
            >
              🎈
            </span>
          </div>
        </div>
      ) : (
        /* --- FLOATING HEARTS & SPARKLES (FOR ANNIVERSARY) --- */
        <div className="absolute -top-10 left-0 right-0 h-28 overflow-hidden pointer-events-none">
          <div className="relative w-full h-full">
            <span
              className="absolute left-[10%] text-2xl animate-[floatHeart1_4s_ease-in-out_infinite]"
              style={{ animationDelay: "0s" }}
            >
              💖
            </span>
            <span
              className="absolute left-[35%] text-xl animate-[floatHeart2_5s_ease-in-out_infinite]"
              style={{ animationDelay: "1.2s" }}
            >
              ✨
            </span>
            <span
              className="absolute right-[32%] text-2xl animate-[floatHeart1_4.2s_ease-in-out_infinite]"
              style={{ animationDelay: "0.7s" }}
            >
              💕
            </span>
            <span
              className="absolute right-[10%] text-xl animate-[floatHeart2_4.6s_ease-in-out_infinite]"
              style={{ animationDelay: "1.8s" }}
            >
              🥂
            </span>
          </div>
        </div>
      )}

      {/* Interactive Soundboard Bar */}
      {interactive && (
        <div className="pointer-events-auto flex items-center justify-center gap-2 mt-2 mb-3">
          {/* Play/Stop Theme Song */}
          <button
            type="button"
            onClick={handleToggleSong}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black transition-all shadow-sm active:scale-95 cursor-pointer ${
              isPlayingMusic
                ? "bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-orange-500/30 animate-pulse"
                : "bg-stone-200/80 dark:bg-stone-800 text-stone-700 dark:text-stone-200 hover:bg-stone-300"
            }`}
          >
            <Music className={`w-3.5 h-3.5 ${isPlayingMusic ? "animate-spin" : ""}`} />
            <span>
              {isPlayingMusic
                ? isBirthday
                  ? "🎵 Playing Birthday Song"
                  : "🎵 Playing Love Waltz"
                : isBirthday
                ? "▶ Play Birthday Song"
                : "▶ Play Love Waltz"}
            </span>
          </button>

          {/* Party Horn SFX */}
          <button
            type="button"
            onClick={handlePartyHorn}
            title="Blow party horn!"
            className={`p-1.5 px-2.5 rounded-full text-xs font-bold bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 hover:bg-amber-200 active:scale-90 transition-all cursor-pointer border border-amber-300 dark:border-amber-700 ${
              hornActive ? "scale-125" : ""
            }`}
          >
            📯 Horn
          </button>

          {/* Meow SFX */}
          <button
            type="button"
            onClick={() => soundManager.playMeow()}
            title="Cat meow!"
            className="p-1.5 px-2.5 rounded-full text-xs font-bold bg-pink-100 dark:bg-pink-950/60 text-pink-700 dark:text-pink-300 hover:bg-pink-200 active:scale-90 transition-all cursor-pointer border border-pink-300 dark:border-pink-700"
          >
            🐾 Meow
          </button>
        </div>
      )}
    </div>
  );
}
