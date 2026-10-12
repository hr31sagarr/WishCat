"use client";

import React, { useState, useEffect } from "react";
import { CatRenderer } from "@/components/cats/CatRenderer";
import { FrameRenderer } from "@/components/frames/FrameRenderer";
import { ConfettiBurst } from "./ConfettiBurst";
import { SoundToggle } from "./SoundToggle";
import { CrazyEffects } from "./CrazyEffects";
import { HeroCinematicIntro } from "./HeroCinematicIntro";
import { PersonalizedMessageCard } from "./PersonalizedMessageCard";
import { BirthdayStoryTimeline } from "./BirthdayStoryTimeline";
import { MemoryStoryGallery } from "./MemoryStoryGallery";
import { BirthdayInteractivePlayground } from "./BirthdayInteractivePlayground";
import { LoveInteractivePlayground } from "./LoveInteractivePlayground";
import { soundManager } from "@/lib/audio";
import { CatId, FrameId, Occasion, Relation, Tone } from "@/types/card";
import { CAT_CHARACTERS, TONES } from "@/lib/constants";
import { Sparkles, Heart, Gift, Clock, Lock, ArrowDown } from "lucide-react";

interface AnimatedCardProps {
  card: {
    id?: string;
    occasion: Occasion;
    receiver_name: string;
    relation: Relation;
    age_or_years?: number | null;
    birthday_date?: string | null;
    message: string;
    tone: Tone;
    cat_id: CatId;
    frame_id: FrameId;
    photo_path?: string | null;
    photo_paths?: string[];
    created_at?: string;
  };
  initiallyOpen?: boolean;
  interactive?: boolean;
}

interface CardMidnightTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isMidnightOrToday: boolean;
  formattedTargetDate: string;
}

function calculateCardMidnightTimeLeft(occasion: Occasion, birthdayDate?: string | null): CardMidnightTime | null {
  if (occasion !== "birthday") return null;

  const MONTH_NAMES = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const now = new Date();

  // If sender did not set a specific future birthday date, card is ready to unwrap immediately today!
  if (!birthdayDate || !birthdayDate.trim()) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isMidnightOrToday: true,
      formattedTargetDate: `${MONTH_NAMES[now.getMonth() + 1]} ${now.getDate()}`,
    };
  }

  let targetMonth: number;
  let targetDay: number;

  const parts = birthdayDate.split("-");
  if (parts.length === 3) {
    targetMonth = parseInt(parts[1], 10);
    targetDay = parseInt(parts[2], 10);
  } else if (parts.length === 2) {
    targetMonth = parseInt(parts[0], 10);
    targetDay = parseInt(parts[1], 10);
  } else {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isMidnightOrToday: true,
      formattedTargetDate: `${MONTH_NAMES[now.getMonth() + 1]} ${now.getDate()}`,
    };
  }

  const formattedTargetDate = `${MONTH_NAMES[targetMonth] || ""} ${targetDay}`;
  const yr = now.getFullYear();
  const isToday = now.getMonth() === targetMonth - 1 && now.getDate() === targetDay;

  if (isToday) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isMidnightOrToday: true, formattedTargetDate };
  }

  let target = new Date(yr, targetMonth - 1, targetDay, 0, 0, 0, 0);
  if (target.getTime() <= now.getTime()) {
    target = new Date(yr + 1, targetMonth - 1, targetDay, 0, 0, 0, 0);
  }

  const diff = Math.max(0, target.getTime() - now.getTime());
  const totalSec = Math.floor(diff / 1000);

  return {
    days: Math.floor(totalSec / 86400),
    hours: Math.floor((totalSec % 86400) / 3600),
    minutes: Math.floor((totalSec % 3600) / 60),
    seconds: totalSec % 60,
    isMidnightOrToday: totalSec === 0,
    formattedTargetDate,
  };
}

export function AnimatedCard({
  card,
  initiallyOpen = false,
  interactive = true,
}: AnimatedCardProps) {
  const [isOpen, setIsOpen] = useState(initiallyOpen);
  const [burstKey, setBurstKey] = useState(0);
  const [isShaking, setIsShaking] = useState(false);
  const [showLockedToast, setShowLockedToast] = useState(false);
  const [previewUnlocked, setPreviewUnlocked] = useState(false);

  // Live midnight countdown for birthday cards
  const [timeLeft, setTimeLeft] = useState<CardMidnightTime | null>(() =>
    calculateCardMidnightTimeLeft(card.occasion, card.birthday_date)
  );

  useEffect(() => {
    if (card.occasion !== "birthday") return;

    const tick = () => {
      setTimeLeft(calculateCardMidnightTimeLeft(card.occasion, card.birthday_date));
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [card.occasion, card.birthday_date]);

  const catMeta = CAT_CHARACTERS.find((c) => c.id === card.cat_id) || CAT_CHARACTERS[0];
  const toneMeta = TONES.find((t) => t.id === card.tone) || TONES[0];

  // Strictly locked before the countdown completes!
  const isLocked =
    card.occasion === "birthday" &&
    !!timeLeft &&
    !timeLeft.isMidnightOrToday &&
    !previewUnlocked;

  const handleOpen = () => {
    if (isOpen) return;

    // Do NOT open if countdown has not ended!
    if (isLocked) {
      setIsShaking(true);
      setShowLockedToast(true);
      soundManager.playMeow();
      setTimeout(() => setIsShaking(false), 500);
      setTimeout(() => setShowLockedToast(false), 3500);
      return;
    }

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

  return (
    <div className="w-full max-w-xl mx-auto relative select-none">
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
          className={`group relative overflow-hidden rounded-3xl p-1 shadow-2xl transition-all duration-300 ${
            isShaking ? "animate-lock-shake" : ""
          } ${
            isLocked
              ? "bg-gradient-to-b from-purple-900/60 via-pink-950/40 to-stone-900 cursor-not-allowed shadow-purple-950/50"
              : "bg-gradient-to-tr from-rose-500 via-pink-500 to-amber-300 cursor-pointer hover:scale-[1.01] active:scale-98 shadow-rose-950/40"
          }`}
        >
          <div className="rounded-[22px] bg-gradient-to-b from-[#1b0e33] via-[#120724] to-[#0a0316] backdrop-blur-xl p-6 sm:p-10 text-center text-white flex flex-col items-center border border-pink-500/20">
            {/* Wax Seal & Ribbon */}
            <div className="relative mb-5">
              <div
                className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center shadow-2xl transition-transform ${
                  isLocked
                    ? "bg-gradient-to-tr from-purple-900 via-pink-950 to-stone-900 ring-2 ring-pink-500/30"
                    : "bg-gradient-to-tr from-rose-600 via-pink-500 to-amber-400 group-hover:scale-105 shadow-xl shadow-rose-500/30 ring-4 ring-pink-300/30"
                }`}
              >
                {isLocked ? (
                  <Lock className="w-10 h-10 sm:w-12 sm:h-12 text-pink-300 animate-pulse" />
                ) : (
                  <Gift className="w-10 h-10 sm:w-12 sm:h-12 text-white animate-bounce" />
                )}
              </div>
              <span
                className={`absolute -bottom-2 -right-2 text-[11px] px-3 py-0.5 rounded-full font-bold shadow-md tracking-wider uppercase ${
                  isLocked ? "bg-purple-900 text-pink-200 border border-pink-500/40" : "bg-gradient-to-r from-rose-500 to-pink-500 text-white animate-pulse shadow-pink-500/30"
                }`}
              >
                {isLocked ? "🔒 Locked!" : "Special Delivery!"}
              </span>
            </div>

            <span className="text-[11px] uppercase tracking-widest text-pink-300/90 font-bold mb-1">
              Furry Surprise Express ✨
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">
              For <span className="loving-gradient-text">{card.receiver_name}</span>
            </h2>

            <p className="text-xs sm:text-sm text-pink-100/70 mb-4 max-w-xs leading-relaxed font-sans">
              {isLocked
                ? `${catMeta.name} is guarding this special surprise until 12:00 AM Midnight!`
                : `${catMeta.name} has arrived with an animated ${card.occasion} journey!`
              }
            </p>

            {/* Live Midnight Countdown Display on Unopened Card */}
            {card.occasion === "birthday" && timeLeft && (
              <div
                className={`w-full my-3 p-4 rounded-2xl backdrop-blur-md border flex flex-col items-center transition-all ${
                  isLocked
                    ? "bg-[#160a28]/90 border-pink-500/30 shadow-inner"
                    : "bg-white/10 border-pink-300/20"
                }`}
              >
                <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-pink-300 mb-2.5">
                  {isLocked ? <Lock className="w-3.5 h-3.5 text-pink-400" /> : <Clock className="w-3.5 h-3.5 text-pink-400" />}
                  <span>
                    {isLocked
                      ? `Locked Until 12:00 AM Midnight · ${timeLeft.formattedTargetDate}`
                      : "It's Midnight — Birthday Unlocked! 🎂"}
                  </span>
                </div>

                {isLocked ? (
                  <div className="flex items-center gap-2 text-center">
                    <div className="flex flex-col items-center bg-gradient-to-b from-[#25103d] to-[#140824] border border-pink-400/40 rounded-xl px-2.5 py-1.5 min-w-[46px] shadow-sm">
                      <span className="text-base sm:text-lg font-black tabular-nums text-pink-100">{String(timeLeft.days).padStart(2, "0")}</span>
                      <span className="text-[8px] uppercase font-bold text-pink-300">Days</span>
                    </div>
                    <span className="font-black text-pink-400">:</span>
                    <div className="flex flex-col items-center bg-gradient-to-b from-[#25103d] to-[#140824] border border-pink-400/40 rounded-xl px-2.5 py-1.5 min-w-[46px] shadow-sm">
                      <span className="text-base sm:text-lg font-black tabular-nums text-pink-100">{String(timeLeft.hours).padStart(2, "0")}</span>
                      <span className="text-[8px] uppercase font-bold text-pink-300">Hours</span>
                    </div>
                    <span className="font-black text-pink-400">:</span>
                    <div className="flex flex-col items-center bg-gradient-to-b from-[#25103d] to-[#140824] border border-pink-400/40 rounded-xl px-2.5 py-1.5 min-w-[46px] shadow-sm">
                      <span className="text-base sm:text-lg font-black tabular-nums text-pink-100">{String(timeLeft.minutes).padStart(2, "0")}</span>
                      <span className="text-[8px] uppercase font-bold text-pink-300">Mins</span>
                    </div>
                    <span className="font-black text-pink-400">:</span>
                    <div className="flex flex-col items-center bg-gradient-to-b from-[#25103d] to-[#140824] border border-pink-400/40 rounded-xl px-2.5 py-1.5 min-w-[46px] shadow-sm">
                      <span className="text-base sm:text-lg font-black tabular-nums text-pink-100">{String(timeLeft.seconds).padStart(2, "0")}</span>
                      <span className="text-[8px] uppercase font-bold text-pink-300">Secs</span>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs font-bold text-pink-200">
                    🎉 It&apos;s their special day! Tap to open the celebration!
                  </p>
                )}
              </div>
            )}

            {/* Lock Toast Warning */}
            {showLockedToast && (
              <div className="w-full mb-3 p-3 rounded-2xl bg-rose-500/20 border border-rose-500/40 text-rose-200 text-xs font-bold animate-[fadeIn_0.2s_ease-out] flex items-center justify-center gap-2">
                <Lock className="w-4 h-4 text-rose-400 shrink-0" />
                <span>🔒 Shh! No peeking! This birthday card opens at 12:00 AM Midnight.</span>
              </div>
            )}

            {/* Action / Unlock Button */}
            <button
              type="button"
              onClick={handleOpen}
              className={`inline-flex items-center gap-2.5 py-4 px-8 rounded-2xl font-black text-base shadow-2xl transition-all mt-3 select-none ${
                isLocked
                  ? "bg-[#180a2b] text-pink-300 border border-pink-500/40 hover:bg-[#200e3a] cursor-not-allowed"
                  : "bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 text-white hover:scale-105 active:scale-95 cursor-pointer shadow-rose-500/30 hover:shadow-pink-500/40"
              }`}
            >
              {isLocked ? (
                <>
                  <Lock className="w-4 h-4 text-pink-400" />
                  <span>Locked Until 12:00 AM Midnight</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 text-amber-200" />
                  <span>Open Your Birthday Wish ✨</span>
                </>
              )}
            </button>

            {/* Sender / Tester Preview Override */}
            {isLocked && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setPreviewUnlocked(true);
                }}
                className="mt-4 text-[11px] font-medium text-pink-300/60 hover:text-white underline underline-offset-2 transition-colors cursor-pointer"
              >
                ⚡ Tester / Sender Preview Override
              </button>
            )}
          </div>
        </div>
      ) : (

        /* ── OPENED ANIMATED BIRTHDAY EXPERIENCE ── */
        <div
          id="wishcat-card-export"
          className="relative rounded-3xl overflow-hidden bg-gradient-to-b from-[#180d2d]/95 via-[#100720]/95 to-[#080212]/95 border border-pink-500/30 shadow-2xl p-4 sm:p-8 transition-all"
        >
          {/* Sound Toggle — top right corner of opened experience */}
          <div className="sticky top-3 right-3 z-30 flex justify-end mb-2">
            <SoundToggle />
          </div>

          {/* Background Ambient Balloons & Floating Hearts */}
          <CrazyEffects occasion={card.occasion} interactive={interactive} />

          {/* 1. Cinematic Prelude / Hero Reveal */}
          <HeroCinematicIntro
            receiverName={card.receiver_name}
            occasion={card.occasion}
          />

          {/* 2. Personalized Message Card */}
          <PersonalizedMessageCard
            receiverName={card.receiver_name}
            message={card.message}
            tone={card.tone}
            catId={card.cat_id}
            relation={card.relation}
            birthdayDate={card.birthday_date}
            createdAt={card.created_at}
          />

          {/* 3. Interactive Birthday Cake OR Love/Anniversary Playground */}
          {card.occasion === "birthday" ? (
            <BirthdayInteractivePlayground
              receiverName={card.receiver_name}
              occasion={card.occasion}
              tone={card.tone}
            />
          ) : (
            <LoveInteractivePlayground
              receiverName={card.receiver_name}
              relation={card.relation}
              tone={card.tone}
              years={card.age_or_years}
            />
          )}

          {/* 4. Memories / Photo Section (if photos present) */}
          <MemoryStoryGallery
            photoUrls={card.photo_paths}
            receiverName={card.receiver_name}
          />

          {/* 5. Birthday Timeline Story */}
          <BirthdayStoryTimeline
            receiverName={card.receiver_name}
            relation={card.relation}
            tone={card.tone}
            occasion={card.occasion}
          />

          {/* 6. Framed Portrait */}
          <div className="max-w-[280px] mx-auto my-8">
            <FrameRenderer
              frameId={card.frame_id}
              photoUrl={card.photo_path}
              photoUrls={card.photo_paths}
              receiverName={card.receiver_name}
              occasion={card.occasion}
            >
              {card.age_or_years && (
                <span className="inline-block mt-1 text-xs font-semibold px-2 py-0.5 rounded-md bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300">
                  {card.occasion === "birthday"
                    ? `Level ${card.age_or_years}`
                    : `${card.age_or_years} Golden Years`}
                </span>
              )}
            </FrameRenderer>
          </div>

          {/* Watermark / Brand stamp */}
          <div className="mt-8 pt-6 border-t border-stone-200/60 dark:border-stone-800/80 flex items-center justify-center gap-1.5 text-xs text-stone-400 dark:text-stone-500 font-medium">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
            <span>via WishCat</span>
          </div>
        </div>
      )}
    </div>
  );
}
