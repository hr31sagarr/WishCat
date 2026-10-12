"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";
import { soundManager } from "@/lib/audio";
import {
  Sparkles,
  Flame,
  Heart,
  RefreshCw,
  ArrowRight,
  Lock,
  Unlock,
  PartyPopper,
} from "lucide-react";

export function HeroInteractiveCardPreview() {
  const [activeOccasion, setActiveOccasion] = useState<"birthday" | "anniversary">("birthday");
  const [isOpen, setIsOpen] = useState(false);

  // Birthday state
  const [candleBlown, setCandleBlown] = useState(false);

  // Love state
  const [loveUnlocked, setLoveUnlocked] = useState(false);
  const [loveMeter, setLoveMeter] = useState(50);
  const [floatingEmojis, setFloatingEmojis] = useState<{ id: number; char: string; x: number }[]>([]);

  const handleOpen = () => {
    soundManager.playCelebrationChime();
    soundManager.playMeow();
    confetti({
      particleCount: 80,
      spread: 75,
      origin: { y: 0.6 },
      colors:
        activeOccasion === "birthday"
          ? ["#f59e0b", "#fbbf24", "#fb7185", "#f43f5e", "#a855f7", "#ffffff"]
          : ["#f43f5e", "#ec4899", "#fda4af", "#fbbf24", "#ffffff"],
    });
    setIsOpen(true);
  };

  const handleBlowCandle = () => {
    if (candleBlown) return;
    soundManager.playBlowCandle();
    soundManager.playCelebrationChime();
    setCandleBlown(true);
    confetti({
      particleCount: 60,
      spread: 65,
      origin: { y: 0.55 },
      colors: ["#fbbf24", "#fb7185", "#ffffff", "#a855f7"],
    });
  };

  const handleUnlockLove = () => {
    soundManager.playCelebrationChime();
    soundManager.playPurr();
    setLoveUnlocked(!loveUnlocked);

    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.55 },
      colors: ["#f43f5e", "#fda4af", "#fbbf24"],
    });
  };

  const handleChargeLove = () => {
    soundManager.playPurr();
    setLoveMeter((prev) => Math.min(prev + 25, 100));

    const newEmojis = Array.from({ length: 4 }).map((_, i) => ({
      id: Date.now() + i,
      char: ["💖", "🌹", "✨", "💕"][i % 4],
      x: Math.random() * 80 + 10,
    }));
    setFloatingEmojis((prev) => [...prev, ...newEmojis]);
    setTimeout(() => {
      setFloatingEmojis((prev) => prev.filter((e) => !newEmojis.some((ne) => ne.id === e.id)));
    }, 2500);

    if (loveMeter >= 75) {
      soundManager.playCelebrationChime();
      confetti({
        particleCount: 70,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#f43f5e", "#ec4899", "#fbbf24"],
      });
    }
  };

  const handleReset = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsOpen(false);
    setCandleBlown(false);
    setLoveUnlocked(false);
    setLoveMeter(50);
  };

  const switchOccasion = (occ: "birthday" | "anniversary") => {
    setActiveOccasion(occ);
    setIsOpen(false);
    setCandleBlown(false);
    setLoveUnlocked(false);
    setLoveMeter(50);
  };

  return (
    <div className="w-full max-w-xl mx-auto relative">
      {/* Floating hearts stream when love charged */}
      <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden">
        <AnimatePresence>
          {floatingEmojis.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 150, scale: 0.6 }}
              animate={{ opacity: [0, 1, 0], y: -50, scale: 1.2 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2, ease: "easeOut" }}
              style={{ position: "absolute", left: `${item.x}%`, bottom: "20%" }}
              className="text-2xl"
            >
              {item.char}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Ambient glow behind the card */}
      <div className="absolute -inset-4 rounded-[40px] bg-gradient-to-r from-rose-500/20 via-purple-500/15 to-amber-400/20 blur-3xl pointer-events-none -z-10" />

      {/* Card Shell */}
      <div className="relative bg-[var(--surface-raised)] dark:bg-[#110c20] border border-[var(--border)] rounded-3xl shadow-[0_20px_80px_rgba(0,0,0,0.12)] dark:shadow-[0_20px_80px_rgba(0,0,0,0.5)] p-5 sm:p-7 overflow-hidden">

        {/* Occasion Switcher & Status Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pb-4 mb-4 border-b border-[var(--border)]">
          {/* Tabs */}
          <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-stone-100 dark:bg-stone-900/90 border border-[var(--border)]">
            <button
              type="button"
              onClick={() => switchOccasion("birthday")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeOccasion === "birthday"
                  ? "bg-rose-500 text-white shadow-md shadow-rose-500/30"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              <span>🎂</span>
              <span>Birthday</span>
            </button>
            <button
              type="button"
              onClick={() => switchOccasion("anniversary")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeOccasion === "anniversary"
                  ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md shadow-pink-500/30"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Heart className="w-3 h-3 fill-current" />
              <span>Love & Anniversary</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            {isOpen && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-[11px] text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Re-seal</span>
              </button>
            )}
            <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] border border-rose-200 dark:border-rose-500/30">
              <Lock className="w-2.5 h-2.5" />
              Live Demo
            </span>
          </div>
        </div>

        {/* ── UNOPENED STATE (MOTION) ── */}
        {!isOpen ? (
          <motion.div
            layout
            onClick={handleOpen}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="group cursor-pointer select-none rounded-2xl relative overflow-hidden bg-gradient-to-b from-[#1e1136] to-[#0c0619] border border-pink-500/20 p-8 sm:p-12 flex flex-col items-center text-center transition-all duration-300 hover:shadow-[0_0_50px_rgba(244,63,94,0.3)]"
          >
            {/* Envelope flap SVG */}
            <div className="absolute top-0 inset-x-0 h-24 pointer-events-none opacity-40">
              <svg viewBox="0 0 400 100" fill="none" className="w-full h-full">
                <path d="M0 0 L200 88 L400 0" stroke="rgba(244, 63, 94, 0.6)" strokeWidth="1.5" />
              </svg>
            </div>

            {/* Ribbon */}
            <div className="absolute top-0 w-6 h-full bg-gradient-to-b from-rose-500/15 via-pink-500/20 to-rose-500/15 border-x border-pink-400/20 pointer-events-none" />

            {/* Inner glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-rose-500/8 via-transparent to-amber-500/8 pointer-events-none" />

            {/* Wax Seal */}
            <div className="relative z-10 my-2">
              <motion.div
                whileHover={{ scale: 1.12, rotate: 6 }}
                className="w-24 h-24 rounded-full bg-gradient-to-br from-rose-500 via-pink-600 to-rose-800 border-2 border-amber-300/70 shadow-[0_0_40px_rgba(244,63,94,0.7)] flex items-center justify-center transition-all duration-300"
              >
                <span className="text-4xl filter drop-shadow-lg">
                  {activeOccasion === "birthday" ? "🐱" : "💖"}
                </span>
              </motion.div>
              <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 text-[9px] font-black tracking-widest uppercase px-3 py-0.5 rounded-full bg-gradient-to-r from-amber-200 to-rose-200 text-stone-900 shadow-lg whitespace-nowrap">
                Break Seal ✨
              </span>
            </div>

            {/* Text */}
            <div className="mt-7 z-10 space-y-1.5">
              <div className="inline-flex items-center gap-1 text-[10px] font-bold text-pink-300/80 uppercase tracking-widest">
                {activeOccasion === "birthday"
                  ? "💌 Private Birthday Keepsake"
                  : "🌹 Eternal Love & Anniversary Keepsake"}
              </div>
              <h3 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
                {activeOccasion === "birthday" ? (
                  <>For Sarah <span className="text-rose-400">❤️</span></>
                ) : (
                  <>For Julian & Maya <span className="text-pink-400">💍</span></>
                )}
              </h3>
              <p className="text-xs text-pink-200/60 font-light max-w-xs mx-auto leading-relaxed pt-0.5">
                {activeOccasion === "birthday"
                  ? "Protected by Sir Bouncelot. Tap the glowing seal to unwrap your midnight surprise!"
                  : "Protected by Cupid Whiskers. Tap the glowing seal to open your romantic anniversary keepsake!"}
              </p>
            </div>

            {/* Action Badge */}
            <div className="mt-8 z-10 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 text-white text-xs font-bold shadow-xl shadow-rose-500/40 group-hover:scale-105 transition-transform">
              <Sparkles className="w-4 h-4 animate-[spin_6s_linear_infinite]" />
              <span>
                {activeOccasion === "birthday"
                  ? "Tap to Unlock Birthday Wish"
                  : "Tap to Reveal Love Keepsake"}
              </span>
            </div>
          </motion.div>
        ) : (
          /* ── REVEALED STATE (MOTION) ── */
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-5"
          >
            {activeOccasion === "birthday" ? (
              /* BIRTHDAY REVEAL */
              <>
                <div className="text-center py-2">
                  <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-500/30 text-rose-600 dark:text-rose-300 text-xs font-semibold mb-3 shadow-sm">
                    <PartyPopper className="w-3.5 h-3.5" />
                    <span>Today is Sarah&apos;s Special Day! 🎂</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
                    Happy Birthday, <span className="loving-gradient-text">Sarah!</span>
                  </h3>
                </div>

                {/* Interactive Cake */}
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={handleBlowCandle}
                  className={`p-6 rounded-2xl border-2 transition-all cursor-pointer text-center relative select-none ${
                    candleBlown
                      ? "bg-[var(--surface-raised)] dark:bg-[#180f28] border-[var(--border)]"
                      : "bg-gradient-to-b from-[#241238] to-[#12081e] border-pink-400/40 shadow-xl shadow-rose-500/15 hover:border-pink-300"
                  }`}
                >
                  <div className="flex flex-col items-center gap-1 mb-1">
                    {!candleBlown ? (
                      <div className="flex items-center justify-center gap-2 animate-bounce">
                        <span className="w-2 h-2 rounded-full bg-amber-400 blur-[1px]" />
                        <Flame className="w-7 h-7 text-amber-400 fill-amber-400 animate-pulse drop-shadow-[0_0_12px_rgba(251,191,36,0.8)]" />
                        <span className="w-2 h-2 rounded-full bg-amber-400 blur-[1px]" />
                      </div>
                    ) : (
                      <div className="text-xs font-bold text-pink-300 py-1 flex items-center gap-1.5">
                        <span>💨</span>
                        <span className="loving-gradient-text font-black text-sm">Wish Granted! ✨</span>
                      </div>
                    )}
                    <div className="text-5xl sm:text-6xl filter drop-shadow-[0_8px_16px_rgba(244,63,94,0.25)]">
                      🎂
                    </div>
                  </div>
                  <div className="mt-2 space-y-0.5">
                    <p className="text-sm font-serif font-bold text-white">
                      {!candleBlown
                        ? "Tap the cake to blow out your candles! 🕯️"
                        : "Celebrating 25 wonderful years of you! 🎉"}
                    </p>
                    <p className="text-xs text-white/50 font-light">
                      {!candleBlown
                        ? "Close your eyes & make a secret wish first..."
                        : "Your wish has been launched into the stars ✨"}
                    </p>
                  </div>
                </motion.div>

                {/* Letter */}
                <div className="p-5 rounded-2xl bg-[#1a0d2e] border border-pink-500/20 text-left relative shadow-inner">
                  <span className="text-rose-400/30 font-serif text-5xl absolute top-1 left-3 select-none leading-none">"</span>
                  <p className="text-sm font-serif italic text-pink-100/90 leading-relaxed pl-6 pr-2">
                    May this year bring you endless spontaneous laughs, pure happiness,
                    and big dreams fulfilled. You make life so much brighter just by being in it!
                  </p>
                  <div className="mt-4 pt-3 border-t border-pink-500/15 flex items-center justify-between text-xs">
                    <span className="text-pink-300 font-semibold">With all my love, Maya 💕</span>
                    <span className="text-amber-300/80 font-medium">October 25</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-1">
                  <Link
                    href="/create/birthday"
                    className="btn-primary flex-1 text-xs sm:text-sm py-3.5"
                  >
                    <span>Create a Birthday Card</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </Link>
                  <Link
                    href="/c/demo"
                    className="btn-secondary px-4 text-xs py-3.5 font-semibold"
                  >
                    Full Screen
                  </Link>
                </div>
              </>
            ) : (
              /* LOVE & ANNIVERSARY REVEAL */
              <>
                <div className="text-center py-2">
                  <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-pink-50 dark:bg-pink-500/15 border border-pink-200 dark:border-pink-500/30 text-pink-600 dark:text-pink-300 text-xs font-semibold mb-3 shadow-sm">
                    <Heart className="w-3.5 h-3.5 fill-current text-rose-500 animate-pulse" />
                    <span>Celebrating 5 Years of Magic & Love 🌹</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
                    Happy Anniversary, <span className="loving-gradient-text">Julian!</span>
                  </h3>
                </div>

                {/* Interactive Love Lock */}
                <div className="p-6 rounded-2xl bg-gradient-to-b from-[#25102d] to-[#14081c] border border-pink-500/30 text-center relative">
                  <div className="flex flex-col items-center justify-center">
                    <motion.button
                      type="button"
                      onClick={handleUnlockLove}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="cursor-pointer focus:outline-none"
                    >
                      {/* Shackle */}
                      <div className="w-20 h-12 mx-auto -mb-3 flex justify-center">
                        <motion.div
                          animate={
                            loveUnlocked
                              ? { rotate: -35, y: -10, x: -5 }
                              : { rotate: 0, y: 0, x: 0 }
                          }
                          transition={{ type: "spring", stiffness: 300, damping: 20 }}
                          className="w-12 h-14 border-4 border-amber-300 rounded-t-full border-b-0 origin-bottom-left shadow-[0_0_15px_rgba(251,191,36,0.5)]"
                        />
                      </div>

                      {/* Padlock Body */}
                      <div className="w-24 h-20 rounded-2xl bg-gradient-to-br from-amber-300 via-rose-400 to-amber-500 border-2 border-amber-200 p-2 flex flex-col items-center justify-center shadow-2xl">
                        <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                          {loveUnlocked ? (
                            <Unlock className="w-4 h-4 text-stone-900" />
                          ) : (
                            <Lock className="w-4 h-4 text-stone-900" />
                          )}
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-wider text-stone-900 mt-1">
                          Julian & Maya
                        </span>
                      </div>
                    </motion.button>

                    <p className="mt-3 text-xs font-semibold text-pink-200">
                      {loveUnlocked
                        ? "✨ Eternal Lock Unsealed! Secret vow unlocked below."
                        : "Tap the padlock to unlock the anniversary promise! 💍"}
                    </p>
                  </div>

                  {/* Chemistry Meter & Burst */}
                  <div className="mt-5 pt-4 border-t border-pink-500/20 flex items-center justify-between gap-3">
                    <div className="text-left">
                      <span className="text-[11px] font-bold text-pink-300 block">
                        Love Flame: {loveMeter}%
                      </span>
                      <span className="text-[10px] text-pink-200/50">
                        Tap spark button for heart rain
                      </span>
                    </div>
                    <motion.button
                      type="button"
                      onClick={handleChargeLove}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-rose-600 text-white text-xs font-bold shadow-md shadow-pink-500/30 flex items-center gap-1.5 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Spark (+25%)</span>
                    </motion.button>
                  </div>
                </div>

                {/* Love Note */}
                <div className="p-5 rounded-2xl bg-[#1d0d29] border border-pink-500/20 text-left relative shadow-inner">
                  <span className="text-pink-400/30 font-serif text-5xl absolute top-1 left-3 select-none leading-none">"</span>
                  <p className="text-sm font-serif italic text-pink-100/90 leading-relaxed pl-6 pr-2">
                    {loveUnlocked
                      ? "Every adventure, every quiet Sunday morning, and every year by your side is my absolute favorite blessing. Here is to a lifetime more, my love."
                      : "Five years of shared smiles, holding hands through life, and building our dream together. You are my forever."}
                  </p>
                  <div className="mt-4 pt-3 border-t border-pink-500/15 flex items-center justify-between text-xs">
                    <span className="text-pink-300 font-semibold">Forever yours, Maya 💕</span>
                    <span className="text-amber-300/80 font-medium">5th Anniversary</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-1">
                  <Link
                    href="/create/anniversary"
                    className="btn-primary flex-1 text-xs sm:text-sm py-3.5 bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500"
                  >
                    <span>Create an Anniversary Card</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </Link>
                  <Link
                    href="/create/anniversary"
                    className="btn-secondary px-4 text-xs py-3.5 font-semibold"
                  >
                    Custom Vow
                  </Link>
                </div>
              </>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}
