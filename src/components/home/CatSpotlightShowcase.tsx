"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CatRenderer } from "@/components/cats/CatRenderer";
import { soundManager } from "@/lib/audio";
import { CAT_CHARACTERS } from "@/lib/constants";
import { CatId } from "@/types/card";
import { Volume2, Sparkles, ArrowRight } from "lucide-react";

export function CatSpotlightShowcase() {
  const [selectedId, setSelectedId] = useState<CatId>("party");
  const selectedCat = CAT_CHARACTERS.find((c) => c.id === selectedId) || CAT_CHARACTERS[0];

  const handlePlayVoice = (catId: CatId) => {
    switch (catId) {
      case "party":
        soundManager.playCelebrationChime();
        soundManager.playMeow();
        break;
      case "judging":
        soundManager.playMeow();
        break;
      case "sleepy":
        soundManager.playPurr();
        setTimeout(() => soundManager.playMeow(), 400);
        break;
      default:
        soundManager.playMeow();
    }
  };

  return (
    <section className="w-full max-w-4xl mx-auto my-16 px-4" aria-label="Messenger Cats Showcase">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-rose-500/20 via-pink-500/20 to-purple-500/20 border border-pink-400/35 text-pink-200 text-xs font-bold uppercase tracking-wider mb-2 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-pink-300" />
          <span>The Delivery Companions</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
          Choose Who Delivers Your <span className="loving-gradient-text">Message</span>
        </h2>
        <p className="text-xs sm:text-sm text-pink-100/80 mt-1.5 max-w-md mx-auto">
          Every feline messenger brings their own unique animations, playful sound effects, and celebratory personality.
        </p>
      </div>

      {/* Interactive Tabs */}
      <div className="flex items-center justify-center gap-2 sm:gap-3 mb-8 flex-wrap">
        {CAT_CHARACTERS.map((cat) => {
          const isActive = cat.id === selectedId;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setSelectedId(cat.id);
                handlePlayVoice(cat.id);
              }}
              className={`flex items-center gap-2.5 px-4.5 py-2.5 rounded-2xl border-2 transition-all cursor-pointer select-none text-xs sm:text-sm font-bold ${
                isActive
                  ? "bg-gradient-to-r from-rose-500/30 via-pink-500/25 to-purple-500/30 border-pink-400 text-white shadow-[0_0_25px_rgba(244,63,94,0.35)] scale-105"
                  : "bg-[#180e2a] border-pink-500/20 text-pink-200/70 hover:text-white hover:border-pink-400/40"
              }`}
            >
              <span className="text-base sm:text-lg">
                {cat.id === "party" ? "🎉" : cat.id === "judging" ? "😼" : "😴"}
              </span>
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>

      {/* Spotlight Podium Stage */}
      <div className="relative rounded-3xl bg-gradient-to-b from-[#1e1136] via-[#140a25] to-[#0c0517] border-2 border-pink-500/30 shadow-[0_0_50px_rgba(244,63,94,0.2)] p-6 sm:p-10 overflow-hidden">
        {/* Spotlight Glow Effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-40 bg-rose-500/15 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 md:gap-12">
          {/* Animated Mascot Canvas */}
          <div className="w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center relative shrink-0">
            {/* Pedestal Halo */}
            <div className="absolute bottom-2 inset-x-4 h-12 bg-rose-500/20 rounded-full blur-md" />
            <CatRenderer catId={selectedCat.id} className="w-full h-full relative z-10" interactive={true} />
          </div>

          {/* Details & Voice Preview */}
          <div className="flex-1 text-center md:text-left space-y-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-pink-300 font-bold">
                {selectedCat.tagline}
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mt-0.5">
                {selectedCat.name}
              </h3>
              <p className="text-xs sm:text-sm text-pink-100/90 font-light leading-relaxed mt-2">
                {selectedCat.description}
              </p>
            </div>

            {/* Personality Badges */}
            <div className="flex items-center justify-center md:justify-start gap-2 flex-wrap text-xs">
              <span className="px-3 py-1.5 rounded-xl bg-pink-500/15 border border-pink-400/30 text-pink-100 font-medium">
                Best For: <strong className="loving-gradient-text">{selectedCat.bestFor}</strong>
              </span>
              <button
                type="button"
                onClick={() => handlePlayVoice(selectedCat.id)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-rose-500/25 to-pink-500/25 hover:from-rose-500/35 hover:to-pink-500/35 border border-pink-400/40 text-pink-100 font-bold transition-all cursor-pointer active:scale-95 shadow-sm"
              >
                <Volume2 className="w-3.5 h-3.5 text-pink-300" />
                <span>Hear Voice</span>
              </button>
            </div>

            {/* CTA to use this cat */}
            <div className="pt-2">
              <Link
                href="/create/birthday"
                className="inline-flex items-center gap-2 py-3.5 px-7 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 text-white font-bold text-xs sm:text-sm shadow-xl shadow-rose-500/35 hover:scale-[1.02] active:scale-98 transition-all"
              >
                <span>Pick {selectedCat.name} for Your Card</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
