"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { soundManager } from "@/lib/audio";
import { Sparkles, Wind, Gift, Heart, Send, Stars } from "lucide-react";
import { InteractiveCake } from "./InteractiveCake";

interface BirthdayInteractivePlaygroundProps {
  receiverName: string;
  occasion: string;
  tone: string;
}

export function BirthdayInteractivePlayground({
  receiverName,
  occasion,
  tone,
}: BirthdayInteractivePlaygroundProps) {
  const [balloons, setBalloons] = useState<{ id: number; left: number; color: string }[]>([]);
  const [isSurpriseRevealed, setIsSurpriseRevealed] = useState(false);
  const [wishText, setWishText] = useState("");
  const [wishSent, setWishSent] = useState(false);

  // Trigger floating balloons up the screen
  const releaseBalloons = () => {
    soundManager.playCelebrationChime();
    const colors = ["#f59e0b", "#fb7185", "#a855f7", "#ec4899", "#38bdf8", "#fbbf24"];
    const newBalloons = Array.from({ length: 8 }).map((_, i) => ({
      id: Date.now() + i,
      left: Math.random() * 85 + 5, // 5% to 90%
      color: colors[i % colors.length],
    }));

    setBalloons((prev) => [...prev, ...newBalloons]);

    setTimeout(() => {
      setBalloons((prev) => prev.filter((b) => !newBalloons.some((nb) => nb.id === b.id)));
    }, 4500);
  };

  // Confetti burst
  const triggerConfetti = () => {
    soundManager.playCelebrationChime();
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#f59e0b", "#fb7185", "#a855f7", "#fbbf24", "#e11d48"],
    });
  };

  // Submit wish
  const handleSealWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wishText.trim()) return;

    soundManager.playCelebrationChime();
    confetti({
      particleCount: 100,
      spread: 90,
      origin: { y: 0.5 },
    });
    setWishSent(true);
  };

  return (
    <section className="w-full max-w-xl mx-auto my-12 px-4 select-none relative" aria-label="Interactive birthday experiences">
      {/* Floating balloons container */}
      {balloons.map((b) => (
        <div
          key={b.id}
          className="fixed bottom-0 pointer-events-none z-50 flex flex-col items-center animate-[floatUp_4s_cubic-bezier(0.2,0.8,0.3,1)_forwards]"
          style={{ left: `${b.left}%` }}
        >
          <div
            className="w-12 h-16 rounded-full shadow-lg relative"
            style={{ backgroundColor: b.color }}
          >
            <div className="absolute top-2 left-2 w-3 h-4 rounded-full bg-white/40 blur-[1px]" />
          </div>
          <div className="w-0.5 h-10 bg-stone-300/80 -mt-0.5" />
        </div>
      ))}

      {/* ── 1. THE INTERACTIVE CAKE & CANDLE BLOWING ── */}
      <div className="rounded-3xl p-6 sm:p-8 glass-luxury shadow-xl mb-8 text-center border border-amber-500/20">
        <span className="text-xs font-black uppercase tracking-widest text-amber-600 dark:text-amber-400">
          {occasion === "anniversary" ? "Celebrate Love" : "Make A Wish"}
        </span>
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white mt-1 mb-2">
          {occasion === "anniversary" ? "Celebration Cake & Candles 🎂" : "Blow Out Your Candles 🎂"}
        </h3>
        <p className="text-xs text-stone-500 dark:text-stone-400 mb-6 max-w-sm mx-auto">
          {occasion === "anniversary"
            ? "Tap the candles to celebrate another sweet milestone year of love and togetherness!"
            : "Tap individual flames to extinguish them, or blow them all at once!"}
        </p>

        <InteractiveCake
          occasion={occasion as "birthday" | "anniversary"}
          receiverName={receiverName}
          className="my-2"
        />
      </div>

      {/* ── 2. QUICK PARTY ACTIONS (BALLOONS & CONFETTI) ── */}
      <div className="grid grid-cols-2 gap-3 mb-8">
        <button
          type="button"
          onClick={releaseBalloons}
          className="py-3.5 px-4 rounded-2xl bg-white/80 dark:bg-stone-800/80 hover:bg-stone-50 dark:hover:bg-stone-750 border border-stone-200/80 dark:border-stone-700/80 shadow-md font-bold text-xs sm:text-sm text-stone-800 dark:text-stone-100 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
        >
          <span className="text-lg">🎈</span>
          <span>Release Balloons</span>
        </button>

        <button
          type="button"
          onClick={triggerConfetti}
          className="py-3.5 px-4 rounded-2xl bg-white/80 dark:bg-stone-800/80 hover:bg-stone-50 dark:hover:bg-stone-750 border border-stone-200/80 dark:border-stone-700/80 shadow-md font-bold text-xs sm:text-sm text-stone-800 dark:text-stone-100 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
        >
          <span className="text-lg">🎊</span>
          <span>Burst Confetti</span>
        </button>
      </div>

      {/* ── 3. SCRATCH / TAP TO REVEAL SECRET SURPRISE MESSAGE ── */}
      <div className="rounded-3xl p-6 glass-luxury shadow-xl mb-8 border border-purple-500/20 text-center">
        <span className="text-xs font-black uppercase tracking-widest text-purple-600 dark:text-purple-400 flex items-center justify-center gap-1.5 mb-1">
          <Gift className="w-3.5 h-3.5" />
          <span>One More Surprise</span>
        </span>
        <h4 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 dark:text-white mb-3">
          A Secret Thought For You
        </h4>

        {!isSurpriseRevealed ? (
          <button
            type="button"
            onClick={() => {
              soundManager.playCelebrationChime();
              setIsSurpriseRevealed(true);
            }}
            className="w-full py-6 px-4 rounded-2xl bg-gradient-to-r from-purple-500/10 via-rose-500/10 to-amber-500/10 border-2 border-dashed border-purple-400/40 hover:border-purple-400/70 text-purple-700 dark:text-purple-300 font-bold text-sm flex flex-col items-center justify-center gap-2 hover:scale-[1.01] active:scale-98 transition-all cursor-pointer shadow-inner"
          >
            <span className="text-3xl animate-bounce">🎁</span>
            <span>Tap to Scratch &amp; Reveal Secret Note ✨</span>
          </button>
        ) : (
          <div className="w-full p-5 rounded-2xl bg-purple-500/10 dark:bg-purple-950/40 border border-purple-500/30 text-stone-800 dark:text-stone-100 animate-[fadeIn_0.3s_ease-out]">
            <p className="font-serif text-base sm:text-lg italic leading-relaxed text-purple-900 dark:text-purple-200">
              {tone === "roast"
                ? `\"Even though we pretend you're getting older, truth is: you're getting better, funnier, and more irreplaceable each day. Cheers to you, ${receiverName}!\"`
                : `\"No matter how far life takes us or how busy the days become, having you in my life will always be one of my greatest blessings. Happy Birthday!\"`}
            </p>
            <span className="text-[11px] font-bold text-purple-600 dark:text-purple-400 block mt-2">
              ❤️ Whispered with love &amp; purrs
            </span>
          </div>
        )}
      </div>

      {/* ── 4. FINAL "MAKE A WISH" INTERACTION ── */}
      <div className="rounded-3xl p-6 sm:p-8 glass-luxury shadow-xl border border-rose-500/20 text-center">
        <span className="text-xs font-black uppercase tracking-widest text-rose-600 dark:text-rose-400 flex items-center justify-center gap-1.5 mb-1">
          <Stars className="w-3.5 h-3.5" />
          <span>Star Wishes</span>
        </span>
        <h4 className="font-serif text-2xl font-bold text-stone-900 dark:text-white mb-2">
          Send Your Wish to the Stars ✨
        </h4>
        <p className="text-xs text-stone-500 dark:text-stone-400 mb-5 max-w-sm mx-auto">
          Type your personal wish for the year ahead and release it into the universe.
        </p>

        {!wishSent ? (
          <form onSubmit={handleSealWish} className="space-y-3">
            <input
              type="text"
              value={wishText}
              onChange={(e) => setWishText(e.target.value)}
              placeholder="e.g. Health, laughter, dream vacation, new puppy..."
              maxLength={100}
              className="w-full px-4 py-3.5 rounded-2xl bg-white dark:bg-stone-850 border-2 border-stone-200 dark:border-stone-700 focus:border-rose-500 dark:focus:border-rose-400 focus:outline-none text-sm text-stone-900 dark:text-white shadow-sm transition-all"
            />
            <button
              type="submit"
              disabled={!wishText.trim()}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-rose-500 to-amber-500 disabled:opacity-50 text-white font-black text-sm shadow-lg shadow-rose-500/25 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Seal My Wish into the Universe ✨</span>
            </button>
          </form>
        ) : (
          <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-300 font-bold text-sm animate-[fadeIn_0.3s_ease-out]">
            <span className="text-3xl block mb-2">🌟</span>
            Your wish has been whispered to the stars: &ldquo;{wishText}&rdquo;!
            <p className="text-xs font-medium text-stone-500 dark:text-stone-400 mt-1">
              May this year make every single dream come true.
            </p>
            <div className="mt-4 pt-3 border-t border-amber-500/20">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(`✨ I just made a secret wish on my WishCat card: "${wishText}"! Thank you so much for the wonderful surprise! 🐾`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold shadow-md shadow-green-600/20 active:scale-95 transition-all"
              >
                <span>💬 Tell Sender via WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
