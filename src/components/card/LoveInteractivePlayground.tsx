"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";
import { soundManager } from "@/lib/audio";
import {
  Heart,
  Sparkles,
  Lock,
  Unlock,
  Send,
  Flame,
  Stars,
  Feather,
  RefreshCw,
  Gift,
  CheckCircle2,
} from "lucide-react";
import { Tone, Relation } from "@/types/card";

interface LoveInteractivePlaygroundProps {
  receiverName: string;
  relation?: Relation;
  tone?: Tone;
  years?: number | null;
}

interface FloatingHeartItem {
  id: number;
  emoji: string;
  x: number;
  scale: number;
  rotate: number;
  duration: number;
}

export function LoveInteractivePlayground({
  receiverName,
  relation = "partner",
  tone = "emotional",
  years,
}: LoveInteractivePlaygroundProps) {
  // Love Lock state
  const [isLockUnlocked, setIsLockUnlocked] = useState(false);

  // Love Meter state (0 - 100)
  const [sparkLevel, setSparkLevel] = useState(25);
  const [sparkCount, setSparkCount] = useState(1);

  // Floating hearts stream
  const [floatingHearts, setFloatingHearts] = useState<FloatingHeartItem[]>([]);

  // Love Letter / Envelope state
  const [letterOpen, setLetterOpen] = useState(false);

  // Love Note Reply
  const [replyText, setReplyText] = useState("");
  const [replySealed, setReplySealed] = useState(false);

  // Trigger floating love rain
  const triggerLoveRain = () => {
    soundManager.playCelebrationChime();
    soundManager.playPurr();

    // Trigger canvas confetti in heart colors (rose, pink, ruby, gold)
    confetti({
      particleCount: 70,
      spread: 80,
      origin: { y: 0.65 },
      colors: ["#f43f5e", "#ec4899", "#fb7185", "#fda4af", "#fbbf24"],
    });

    const emojis = ["💖", "💕", "🌹", "✨", "💌", "🥰", "🌸", "🥂"];
    const newItems: FloatingHeartItem[] = Array.from({ length: 10 }).map((_, i) => ({
      id: Date.now() + i,
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
      x: Math.random() * 84 + 8, // 8% to 92%
      scale: Math.random() * 0.5 + 0.9,
      rotate: Math.random() * 40 - 20,
      duration: Math.random() * 1.5 + 3.2,
    }));

    setFloatingHearts((prev) => [...prev, ...newItems]);

    setTimeout(() => {
      setFloatingHearts((prev) =>
        prev.filter((h) => !newItems.some((nh) => nh.id === h.id))
      );
    }, 4500);
  };

  // Toggle Love Lock
  const handleToggleLock = () => {
    if (!isLockUnlocked) {
      soundManager.playCelebrationChime();
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.5 },
        colors: ["#fbbf24", "#f43f5e", "#fda4af"],
      });
      setIsLockUnlocked(true);
    } else {
      soundManager.playPurr();
      setIsLockUnlocked(false);
    }
  };

  // Tap Love Spark
  const handleChargeSpark = () => {
    soundManager.playPurr();
    setSparkCount((prev) => prev + 1);
    setSparkLevel((prev) => {
      const next = Math.min(prev + 25, 100);
      if (next === 100) {
        soundManager.playCelebrationChime();
        confetti({
          particleCount: 90,
          spread: 85,
          origin: { y: 0.6 },
          colors: ["#e11d48", "#ff69b4", "#f59e0b", "#a855f7"],
        });
      }
      return next;
    });

    // Spawn 2 micro hearts on click
    const miniBurst: FloatingHeartItem[] = [
      {
        id: Date.now(),
        emoji: "💖",
        x: Math.random() * 60 + 20,
        scale: 1.1,
        rotate: Math.random() * 30 - 15,
        duration: 3,
      },
    ];
    setFloatingHearts((prev) => [...prev, ...miniBurst]);
    setTimeout(() => {
      setFloatingHearts((prev) => prev.filter((h) => h.id !== miniBurst[0].id));
    }, 3000);
  };

  // Seal love wish
  const handleSealReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    soundManager.playCelebrationChime();
    soundManager.playMeow();
    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.6 },
      colors: ["#f43f5e", "#ec4899", "#fbbf24"],
    });
    setReplySealed(true);
  };

  // Spark level labels
  const getSparkTier = () => {
    if (sparkLevel < 40) return { label: "Sweet Connection 💕", color: "from-pink-400 to-rose-400" };
    if (sparkLevel < 75) return { label: "Radiant Chemistry ✨", color: "from-rose-500 to-pink-500" };
    if (sparkLevel < 100) return { label: "Unbreakable Devotion 🌹", color: "from-pink-500 to-purple-600" };
    return { label: "Infinite Soulmates ♾️💖", color: "from-rose-500 via-pink-500 to-amber-400" };
  };

  const sparkTier = getSparkTier();

  return (
    <div className="my-8 w-full relative">
      {/* ── FLOATING HEARTS OVERLAY (MOTION PARTICLES) ── */}
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
        <AnimatePresence>
          {floatingHearts.map((heart) => (
            <motion.div
              key={heart.id}
              initial={{ opacity: 0, y: "100vh", scale: 0.5, rotate: 0 }}
              animate={{
                opacity: [0, 1, 1, 0],
                y: "-15vh",
                scale: heart.scale,
                rotate: heart.rotate,
                x: [0, Math.sin(heart.id) * 30, Math.cos(heart.id) * -30, 0],
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: heart.duration,
                ease: "easeOut",
              }}
              style={{
                position: "absolute",
                left: `${heart.x}%`,
                fontSize: "2rem",
              }}
            >
              {heart.emoji}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Main Container */}
      <div className="space-y-6">

        {/* ── 1. LOVE LOCK HERO INTERACTION ── */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl p-6 sm:p-8 bg-gradient-to-b from-[#25102d] to-[#14081c] border border-pink-500/25 shadow-xl text-center overflow-hidden"
        >
          {/* Background Ambient Romantic Glow */}
          <div className="absolute -top-16 -left-16 w-56 h-56 bg-rose-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-16 -right-16 w-56 h-56 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Header Tag */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-semibold mb-4">
            <Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-400 animate-pulse" />
            <span>The Eternal Love Lock</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-serif font-bold text-white mb-2">
            Locked in Heart with <span className="loving-gradient-text">{receiverName}</span>
          </h3>
          <p className="text-xs text-pink-200/70 max-w-md mx-auto mb-6">
            {years
              ? `Celebrating ${years} unforgettable years of growing together. Tap the golden lock to reveal the secret promise.`
              : "A timeless token of love, forged with affection. Tap the golden lock to reveal the secret anniversary promise."}
          </p>

          {/* The Physical Golden Padlock Component */}
          <div className="flex flex-col items-center justify-center py-2">
            <motion.button
              type="button"
              onClick={handleToggleLock}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative group cursor-pointer focus:outline-none"
              aria-label={isLockUnlocked ? "Relock Love Lock" : "Unlock Love Lock"}
            >
              {/* Shackle */}
              <div className="relative w-24 h-16 mx-auto -mb-4 flex justify-center">
                <motion.div
                  animate={
                    isLockUnlocked
                      ? { rotate: -35, y: -14, x: -6 }
                      : { rotate: 0, y: 0, x: 0 }
                  }
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="w-14 h-16 border-4 border-amber-300 rounded-t-full border-b-0 origin-bottom-left shadow-[0_0_15px_rgba(251,191,36,0.5)]"
                />
              </div>

              {/* Padlock Body */}
              <motion.div
                animate={
                  isLockUnlocked
                    ? {
                        boxShadow: "0 0 35px rgba(244,63,94,0.6)",
                        borderColor: "rgba(251,191,36,0.9)",
                      }
                    : {
                        boxShadow: "0 0 20px rgba(251,191,36,0.3)",
                      }
                }
                className="w-28 h-24 rounded-2xl bg-gradient-to-br from-amber-300 via-rose-400 to-amber-500 border-2 border-amber-200/80 p-2 flex flex-col items-center justify-center relative shadow-2xl transition-all"
              >
                {/* Heart Emblem */}
                <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30 shadow-inner">
                  {isLockUnlocked ? (
                    <Unlock className="w-5 h-5 text-stone-900" />
                  ) : (
                    <Lock className="w-5 h-5 text-stone-900" />
                  )}
                </div>

                {/* Engraving */}
                <span className="text-[10px] font-black uppercase tracking-widest text-stone-900 mt-1 drop-shadow-sm truncate max-w-[90px]">
                  {receiverName}
                </span>
                <span className="text-[9px] font-medium text-stone-900/80 -mt-0.5">
                  Forever ✨
                </span>
              </motion.div>
            </motion.button>

            <span className="mt-4 text-xs font-medium text-pink-300/80">
              {isLockUnlocked
                ? "✨ Padlock Unlocked! Secret vow unveiled below."
                : "👆 Tap the lock to break the seal of affection"}
            </span>
          </div>

          {/* ── SECRET VOW REVEAL (EXPANDABLE) ── */}
          <AnimatePresence>
            {isLockUnlocked && (
              <motion.div
                initial={{ opacity: 0, height: 0, scale: 0.95 }}
                animate={{ opacity: 1, height: "auto", scale: 1 }}
                exit={{ opacity: 0, height: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="mt-6 overflow-hidden"
              >
                <div className="p-5 rounded-2xl bg-[#1e0e29] border border-rose-400/40 text-left relative shadow-inner">
                  <div className="flex items-center gap-2 mb-2 text-rose-300 text-xs font-semibold">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span>Secret Anniversary Promise:</span>
                  </div>
                  <p className="text-sm font-serif italic text-pink-100 leading-relaxed">
                    {tone === "roast"
                      ? `"I promise to always steal the blankets, laugh at your questionable jokes, and love you anyway—no refunds or exchanges, you are stuck with me forever!"`
                      : tone === "emotional"
                      ? `"In every crowd and in every quiet room, my heart always looks for you. Thank you for making ordinary days feel like poetry, and our journey feel like home."`
                      : `"Here is to more late-night snacks, effortless giggles, sweet spontaneous adventures, and knowing that every day with you is my absolute favorite day."`}
                  </p>
                  <div className="mt-3 pt-2.5 border-t border-rose-500/20 flex items-center justify-between text-[11px] text-pink-300/80">
                    <span>Bond Level: Irreplaceable 💫</span>
                    <span>Sealed with Cat Claws 🐾</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* ── 2. INTERACTIVE LOVE METER & LOVE RAIN BUTTONS ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Spark Meter */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="p-5 rounded-2xl bg-[#1a0c24] border border-pink-500/20 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
                  Love Chemistry Meter
                </span>
                <span className="text-xs font-black text-rose-300">
                  {sparkLevel}%
                </span>
              </div>

              {/* Progress Bar with Motion */}
              <div className="w-full h-3 bg-stone-900 rounded-full overflow-hidden p-0.5 border border-pink-500/20 mb-2">
                <motion.div
                  className={`h-full rounded-full bg-gradient-to-r ${sparkTier.color}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${sparkLevel}%` }}
                  transition={{ type: "spring", stiffness: 120, damping: 15 }}
                />
              </div>

              <p className="text-xs font-semibold text-pink-200">
                {sparkTier.label}
              </p>
              <p className="text-[11px] text-pink-200/50 mt-0.5">
                {sparkCount === 1
                  ? "Tap to feed the love flame and see sparks fly!"
                  : `Tapped ${sparkCount} times! Sparking unconditional warmth.`}
              </p>
            </div>

            <motion.button
              type="button"
              onClick={handleChargeSpark}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              className="mt-4 w-full py-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white text-xs font-bold shadow-lg shadow-rose-500/25 flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Charge Love Spark (+25%)</span>
            </motion.button>
          </motion.div>

          {/* Love Shower / Rain Trigger */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="p-5 rounded-2xl bg-[#1a0c24] border border-pink-500/20 flex flex-col justify-between"
          >
            <div>
              <span className="text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider flex items-center gap-1.5 mb-2">
                <Stars className="w-3.5 h-3.5 text-amber-400" />
                Rose Petal & Heart Shower
              </span>
              <p className="text-sm font-serif font-bold text-white mb-1">
                Shower {receiverName} with Love
              </p>
              <p className="text-xs text-pink-200/60 leading-relaxed">
                Release an enchanted cascade of floating heart reactions, romantic rose petals, and sparkling glitter over the screen.
              </p>
            </div>

            <motion.button
              type="button"
              onClick={triggerLoveRain}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              className="mt-4 w-full py-2.5 rounded-xl bg-gradient-to-r from-pink-500 via-rose-500 to-amber-400 hover:opacity-95 text-white text-xs font-bold shadow-lg shadow-pink-500/25 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Heart className="w-3.5 h-3.5 fill-current" />
              <span>Send Cascading Love Rain 🌹</span>
            </motion.button>
          </motion.div>
        </div>

        {/* ── 3. ELEGANT 3D UNWRAPPABLE LOVE LETTER ── */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="rounded-3xl p-6 bg-gradient-to-b from-[#210e2d] to-[#12071a] border border-pink-500/25 text-center"
        >
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-pink-500/15">
            <div className="flex items-center gap-2">
              <Feather className="w-4 h-4 text-rose-400" />
              <span className="text-xs font-bold text-white uppercase tracking-wider">
                Wax-Sealed Love Capsule
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                soundManager.playMeow();
                setLetterOpen(!letterOpen);
              }}
              className="text-xs text-pink-300 hover:text-white font-medium flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              <span>{letterOpen ? "Fold Letter" : "Unfold Letter"}</span>
            </button>
          </div>

          {/* Letter Surface */}
          <motion.div
            layout
            onClick={() => {
              if (!letterOpen) {
                soundManager.playCelebrationChime();
                setLetterOpen(true);
              }
            }}
            className={`p-6 rounded-2xl transition-all cursor-pointer select-none text-left relative ${
              letterOpen
                ? "bg-[#fffaf6] dark:bg-[#20102b] border-2 border-rose-400/50 shadow-2xl"
                : "bg-gradient-to-r from-rose-950/40 via-purple-950/40 to-rose-950/40 border border-pink-500/30 hover:border-pink-400 hover:shadow-lg"
            }`}
          >
            {!letterOpen ? (
              <div className="text-center py-6 space-y-3">
                <div className="w-14 h-14 mx-auto rounded-full bg-rose-600/20 border-2 border-rose-400/60 flex items-center justify-center text-2xl shadow-lg">
                  💌
                </div>
                <h4 className="text-base font-serif font-bold text-white">
                  A Sealed Message for {receiverName}
                </h4>
                <p className="text-xs text-pink-200/60 max-w-xs mx-auto">
                  Tucked safely inside this envelope is a reminder of how cherished you are.
                </p>
                <span className="inline-block px-4 py-1.5 rounded-full bg-rose-500/20 text-rose-300 text-xs font-bold border border-rose-500/30">
                  Tap to Unfold Letter 💌
                </span>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between text-xs text-stone-500 dark:text-pink-300/70 border-b border-rose-200 dark:border-pink-500/20 pb-2">
                  <span className="font-serif italic font-medium">To My Beloved {receiverName}</span>
                  <span className="font-mono text-[10px]">Forever & Always</span>
                </div>

                <p className="text-sm font-serif italic text-stone-800 dark:text-pink-100/90 leading-relaxed">
                  &ldquo;Love is not just about counting the days, but about making every single moment matter.
                  Thank you for being my constant anchor, my favorite laughter, and the sweetest chapter
                  in my entire story.&rdquo;
                </p>

                <div className="pt-2 flex items-center justify-between text-xs">
                  <span className="text-rose-600 dark:text-rose-400 font-bold">
                    With infinite fondness 💕
                  </span>
                  <span className="text-stone-400 dark:text-stone-500 text-[11px]">
                    Paw-stamped by WishCat 🐾
                  </span>
                </div>
              </motion.div>
            )}
          </motion.div>
        </motion.div>

        {/* ── 4. SEND A SEALED LOVE WISH BACK ── */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="p-6 rounded-3xl bg-[#170a21] border border-pink-500/20 text-center"
        >
          <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-pink-300 mb-1">
            <Gift className="w-3.5 h-3.5 text-rose-400" />
            <span>Send a Sweet Wish Back</span>
          </div>
          <h4 className="text-lg font-serif font-bold text-white mb-2">
            Seal a Note in Return
          </h4>

          {!replySealed ? (
            <form onSubmit={handleSealReply} className="max-w-md mx-auto space-y-3">
              <p className="text-xs text-pink-200/60">
                Send a quick warm reply or heart reaction back to the sender!
              </p>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="You mean the world to me too... 💕"
                  maxLength={120}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-stone-900/80 border border-pink-500/30 text-white placeholder:text-stone-500 text-xs focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-400"
                />
                <button
                  type="submit"
                  disabled={!replyText.trim()}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 disabled:opacity-40 text-white text-xs font-bold shadow-lg shadow-rose-500/25 flex items-center gap-1.5 cursor-pointer transition-all shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send</span>
                </button>
              </div>
            </form>
          ) : (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="p-4 rounded-2xl bg-rose-500/15 border border-rose-500/30 max-w-md mx-auto flex items-center justify-center gap-3 text-left"
            >
              <CheckCircle2 className="w-6 h-6 text-rose-400 shrink-0" />
              <div>
                <p className="text-xs font-bold text-white">Your Note Has Been Sealed!</p>
                <p className="text-[11px] text-pink-200/70 italic">&ldquo;{replyText}&rdquo;</p>
              </div>
            </motion.div>
          )}
        </motion.div>

      </div>
    </div>
  );
}
