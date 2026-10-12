"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CatRenderer } from "@/components/cats/CatRenderer";
import { soundManager } from "@/lib/audio";
import { CAT_CHARACTERS } from "@/lib/constants";
import { CatId } from "@/types/card";
import { Volume2, Sparkles, ArrowRight, Zap } from "lucide-react";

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

  const CAT_EMOJIS: Record<string, string> = {
    party: "🎉",
    judging: "😼",
    sleepy: "😴",
  };

  return (
    <section className="w-full" aria-label="Messenger Cats Showcase">
      {/* Section Header */}
      <div className="text-center mb-12">
        <div className="pill shimmer-badge pill-accent inline-flex mb-4 shadow-sm">
          <Sparkles className="w-3 h-3" />
          <span>The Delivery Companions</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--text-primary)] tracking-tight mb-4">
          Choose Who Delivers Your{" "}
          <span className="loving-gradient-text">Message</span>
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md mx-auto leading-relaxed">
          Every feline messenger brings their own unique animations, playful
          sound effects, and celebratory personality.
        </p>
      </div>

      {/* Tab Selector */}
      <div className="flex items-center justify-center gap-2.5 sm:gap-3 mb-8 flex-wrap">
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
              className={`flex items-center gap-2.5 px-5 py-2.5 rounded-2xl border-2 transition-all duration-200 cursor-pointer select-none text-sm font-bold ${
                isActive
                  ? "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)] scale-105 shadow-[0_4px_20px_rgba(244,63,94,0.25)]"
                  : "bg-[var(--surface)] border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] hover:bg-[var(--accent-soft)]"
              }`}
            >
              <span className="text-base">{CAT_EMOJIS[cat.id] ?? "🐱"}</span>
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>

      {/* Spotlight Stage */}
      <div className="relative bg-[var(--surface)] border border-[var(--border)] rounded-3xl shadow-[var(--shadow-card)] overflow-hidden">
        {/* Subtle top gradient glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-rose-500/8 dark:bg-rose-500/15 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 md:gap-12 p-8 sm:p-12">
          {/* Animated Mascot */}
          <div className="relative shrink-0">
            {/* Stage pedestal */}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-40 h-8 bg-gradient-to-r from-transparent via-rose-500/15 to-transparent rounded-full blur-md" />
            <div className="w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center relative">
              <CatRenderer
                catId={selectedCat.id}
                className="w-full h-full relative z-10"
                interactive={true}
              />
            </div>
          </div>

          {/* Details Panel */}
          <div className="flex-1 text-center md:text-left space-y-5">
            {/* Label + Name */}
            <div>
              <span className="text-xs uppercase tracking-widest font-bold text-[var(--accent)] block mb-1">
                {selectedCat.tagline}
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--text-primary)] tracking-tight">
                {selectedCat.name}
              </h3>
            </div>

            <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-sm">
              {selectedCat.description}
            </p>

            {/* Badges */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
              <span className="pill pill-accent">
                <Zap className="w-3 h-3" />
                Best For: {selectedCat.bestFor}
              </span>
              <button
                type="button"
                onClick={() => handlePlayVoice(selectedCat.id)}
                className="pill pill-purple gap-1.5 cursor-pointer hover:scale-105 active:scale-95 transition-transform"
              >
                <Volume2 className="w-3 h-3" />
                <span>Hear Voice</span>
              </button>
            </div>

            {/* CTA */}
            <div>
              <Link
                href="/create/birthday"
                className="btn-primary inline-flex text-sm"
              >
                <span>Pick {selectedCat.name} for Your Card</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
