"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  CalendarPlus,
  Check,
  Copy,
  Feather,
  Heart,
  Lock,
  MailOpen,
  Printer,
  RefreshCw,
  RotateCcw,
  Send,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { ENVELOPE_THEMES, OCCASION_MAP } from "@/lib/cardTemplates";
import { getCardTargetDate } from "@/lib/countdown";
import { buildGoogleCalendarQuickAddUrl } from "@/lib/googleCalendar";
import {
  playEnvelopeOpen,
  playPigeonChime,
  playSealCrack,
  setSoundMuted,
} from "@/lib/soundEffects";
import {
  normalizeCardStyle,
  type CardReactionEntry,
  type CardRecord,
  type Occasion,
} from "@/types/card";
import CountdownClock from "@/components/countdown/CountdownClock";
import WishCatMascot from "@/components/mascot/WishCatMascot";
import EnvelopeStage from "@/components/pigeon/EnvelopeStage";
import PigeonDeliveryAnimation from "@/components/pigeon/PigeonDeliveryAnimation";
import WaxSeal from "@/components/pigeon/WaxSeal";
import {
  DynamicCake3D,
  DynamicEnvelope3D,
  DynamicPigeon3D,
} from "@/components/three/ThreeScenes";
import CelebrationEffects, {
  fireCelebrationBurst,
} from "./CelebrationEffects";
import InteractiveCake from "./InteractiveCake";
import PhotoGallery from "./PhotoGallery";

interface Props {
  card: CardRecord;
  initiallyLocked?: boolean;
}

type Stage = "locked" | "arriving" | "sealed" | "opened";

const QUICK_REACTIONS = [
  { emoji: "💖", label: "Huge Hug!" },
  { emoji: "🥹", label: "Happy Tears!" },
  { emoji: "🐾", label: "Purr-fect!" },
  { emoji: "🥰", label: "Made My Day!" },
];

export default function CardView({ card, initiallyLocked = false }: Props) {
  const styleConfig = normalizeCardStyle(card.card_style);
  const envTheme =
    ENVELOPE_THEMES[styleConfig.envelopeStyle] ??
    ENVELOPE_THEMES["blush-silk"];
  const occasionKey = (card.occasion as Occasion) || "general";
  const occasionMeta = OCCASION_MAP[occasionKey] ?? OCCASION_MAP.general;
  const color = card.theme_color ?? "#EB6F82";

  const targetDate = useMemo(() => {
    if (!styleConfig.eventDate) return null;
    return getCardTargetDate(styleConfig.eventDate);
  }, [styleConfig.eventDate]);

  const [stage, setStage] = useState<Stage>(() =>
    initiallyLocked ? "locked" : "arriving"
  );
  const [envelopeView, setEnvelopeView] = useState<"3d" | "front">("3d");
  const [isOpening, setIsOpening] = useState(false);
  const [sealState, setSealState] = useState<"intact" | "broken">("intact");
  const [copied, setCopied] = useState(false);
  const [muted, setMuted] = useState(false);

  const [reactions, setReactions] = useState<CardReactionEntry[]>(
    () => card.reactions ?? []
  );
  const [replyNote, setReplyNote] = useState("");
  const [sendingReaction, setSendingReaction] = useState(false);
  const [reactionSentMsg, setReactionSentMsg] = useState<string | null>(null);

  // Advance automatically from 3D Pigeon Arrival into the Sealed 3D Envelope
  useEffect(() => {
    if (stage !== "arriving") return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    playPigeonChime();
    const timer = setTimeout(
      () => setStage("sealed"),
      prefersReduced ? 350 : 2300
    );
    return () => clearTimeout(timer);
  }, [stage]);

  const handleUnlockCountdown = useCallback(() => {
    setStage("arriving");
  }, []);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    setSoundMuted(next);
  };

  const handleBreakSeal = () => {
    if (isOpening) return;
    playSealCrack();
    setSealState("broken");
    setEnvelopeView("3d");
    setIsOpening(true);

    setTimeout(() => {
      playEnvelopeOpen(styleConfig.soundVibe ?? "chimes");
      fireCelebrationBurst(styleConfig.effectPreset, color);
    }, 360);

    setTimeout(() => {
      setStage("opened");
    }, 1000);
  };

  const handleReplayDelivery = () => {
    setIsOpening(false);
    setSealState("intact");
    setEnvelopeView("3d");
    setStage("arriving");
  };

  const handleCopy = async () => {
    if (typeof window === "undefined") return;
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const submitReaction = async (
    emoji: string,
    label: string,
    customNote?: string
  ) => {
    setSendingReaction(true);
    setReactionSentMsg(null);
    try {
      const res = await fetch(`/api/cards/${encodeURIComponent(card.id)}/react`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          emoji,
          label,
          note: customNote?.trim() || undefined,
          author: card.receiver_name,
        }),
      });
      const data = (await res.json()) as {
        success?: boolean;
        persisted?: boolean;
        reaction?: CardReactionEntry;
        reactions?: CardReactionEntry[];
      };
      if (res.ok && data.success) {
        if (data.persisted && Array.isArray(data.reactions)) {
          setReactions(data.reactions);
        } else if (data.reaction) {
          setReactions((prev) => [...prev, data.reaction!]);
        }
        setReplyNote("");
        setReactionSentMsg("Hug Pigeon sent right back!");
        fireCelebrationBurst(styleConfig.effectPreset, color);
      }
    } catch {
      // Fallback local display
    } finally {
      setSendingReaction(false);
    }
  };

  // Stage 0: Time-Capsule Countdown Lock
  if (stage === "locked" && targetDate) {
    const calUrl = buildGoogleCalendarQuickAddUrl({
      title: `💌 Open ${card.receiver_name}'s WishCat Letter`,
      date: styleConfig.eventDate ?? "",
      details: "Your WishCat Time-Capsule envelope unlocks today!",
    });

    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-8 bg-dots"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 35%, ${color}20, transparent 62%)`,
        }}
      >
        <div className="w-full max-w-2xl rounded-[32px] bg-white/95 border border-[#f1ddd6] card-cuddle p-6 sm:p-10 text-center space-y-6">
          <div className="flex flex-col items-center gap-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#fff7f3] border border-[#f1ddd6] text-xs font-bold uppercase tracking-widest text-[#7c635e]">
              <Lock className="w-3.5 h-3.5" style={{ color }} />
              <span>Kept Safe Until Your Special Day</span>
            </div>
            <WishCatMascot
              mood="sleeping"
              themeColor={color}
              size="sm"
              caption="Guarding your surprise!"
            />
          </div>

          <div>
            <h1 className="font-display text-3xl sm:text-4xl text-[#3b2624]">
              A loving surprise awaits {card.receiver_name}
            </h1>
            <p className="text-sm text-[#7c635e] mt-1.5">
              Our little carrier pigeon arrived early! This wax-sealed letter
              will gently open as soon as the countdown reaches zero.
            </p>
          </div>

          <DynamicEnvelope3D
            themeColor={color}
            envelopeStyle={styleConfig.envelopeStyle}
            sealDesign={styleConfig.sealDesign}
            face="back"
            interactive={false}
            className="w-full h-[220px] sm:h-[250px]"
            fallback={
              <EnvelopeStage
                receiverName={card.receiver_name}
                senderName={card.sender_name}
                occasion={card.occasion}
                themeColor={color}
                styleConfig={styleConfig}
                face="back"
                compact
              />
            }
          />

          <CountdownClock
            targetDate={targetDate}
            accentColor={color}
            variant="hero"
            onComplete={handleUnlockCountdown}
          />

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href={calUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-white text-xs sm:text-sm font-bold hover:opacity-95 shadow-sm"
              style={{ backgroundColor: color }}
            >
              <CalendarPlus className="w-4 h-4" />
              Remind Me on Google Calendar
            </a>
            <button
              type="button"
              onClick={handleUnlockCountdown}
              className="px-4 py-2.5 rounded-full border border-[#f1ddd6] text-xs font-semibold text-[#7c635e] hover:bg-[#fff5f0] cursor-pointer"
            >
              Peek Early (Sender Preview)
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Stage 1: 3D Carrier Pigeon Arrival Scene
  if (stage === "arriving") {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-8 bg-dots"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 30%, ${color}1C, transparent 60%)`,
        }}
      >
        <div
          className="w-full max-w-2xl rounded-[32px] overflow-hidden border border-[#f1ddd6] card-cuddle p-6 text-center"
          style={{
            background: `linear-gradient(180deg, #EAF4FD 0%, ${color}1E 60%, #FFF7F0 100%)`,
          }}
        >
          <DynamicPigeon3D
            mode="arrival"
            themeColor={color}
            envelopeBg={envTheme.paperBg}
            className="w-full h-[310px] sm:h-[360px]"
            fallback={
              <PigeonDeliveryAnimation
                variant="arrival"
                receiverName={card.receiver_name}
                senderName={card.sender_name}
                occasion={card.occasion}
                themeColor={color}
                styleConfig={styleConfig}
                onComplete={() => setStage("sealed")}
              />
            }
          />

          <span
            className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest mt-2"
            style={{ backgroundColor: `${color}20`, color }}
          >
            ♥ Pigeon Air Mail ♥
          </span>
          <h2 className="font-display text-2xl sm:text-3xl text-[#3b2624] mt-1">
            A loving letter for {card.receiver_name}
          </h2>
          <p className="text-sm text-[#7c635e] mt-1">
            Gently landing your wax-sealed envelope...
          </p>

          <button
            type="button"
            onClick={() => setStage("sealed")}
            className="mt-4 px-4 py-1.5 rounded-full bg-white/90 border border-[#f1ddd6] text-xs font-bold text-[#7c635e] hover:text-[#3b2624] cursor-pointer"
          >
            Open now →
          </button>
        </div>
      </div>
    );
  }

  // Stage 2: Interactive Sealed 3D Envelope Waiting for Tap
  if (stage === "sealed") {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-between p-4 sm:p-8 bg-dots"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 45%, ${color}1A, transparent 62%)`,
        }}
      >
        <div className="w-full max-w-3xl flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 border border-[#f1ddd6] text-xs font-bold text-[#7c635e] shadow-2xs">
            <Heart className="w-3.5 h-3.5 fill-current" style={{ color }} />
            <span>WishCat Love Post</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setEnvelopeView((v) => (v === "3d" ? "front" : "3d"))
              }
              disabled={isOpening}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 border border-[#f1ddd6] text-xs font-bold text-[#3b2624] hover:bg-white transition-colors shadow-2xs cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{envelopeView === "3d" ? "See Address" : "3D Wax Seal"}</span>
            </button>

            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? "Unmute sound effects" : "Mute sound effects"}
              className="w-9 h-9 rounded-full bg-white/95 border border-[#f1ddd6] flex items-center justify-center text-[#7c635e] hover:text-[#3b2624] shadow-2xs cursor-pointer"
            >
              {muted ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        <div className="w-full max-w-2xl my-auto py-6 text-center step-enter">
          <div className="mb-4">
            <p
              className="text-xs font-bold uppercase tracking-[0.2em]"
              style={{ color }}
            >
              ♥ {styleConfig.deliveryNote || "Sealed With Love"} ♥
            </p>
            <h1 className="font-display text-3xl sm:text-4xl text-[#3b2624] mt-1">
              A sweet letter arrived for {card.receiver_name}
            </h1>
            {card.sender_name && (
              <p className="text-sm text-[#7c635e] mt-1">
                Sent across the clouds by {card.sender_name}
              </p>
            )}
          </div>

          {envelopeView === "3d" ? (
            <DynamicEnvelope3D
              themeColor={color}
              envelopeStyle={styleConfig.envelopeStyle}
              sealDesign={styleConfig.sealDesign}
              isOpening={isOpening}
              interactive
              face="back"
              onBreakSeal={handleBreakSeal}
              className="w-full h-[300px] sm:h-[360px]"
              fallback={
                <EnvelopeStage
                  receiverName={card.receiver_name}
                  senderName={card.sender_name}
                  occasion={card.occasion}
                  themeColor={color}
                  styleConfig={styleConfig}
                  face="back"
                  isOpening={isOpening}
                  sealState={sealState}
                  interactiveSeal
                  onBreakSeal={handleBreakSeal}
                  previewMessage={card.message}
                />
              }
            />
          ) : (
            <div className="py-4">
              <EnvelopeStage
                receiverName={card.receiver_name}
                senderName={card.sender_name}
                occasion={card.occasion}
                themeColor={color}
                styleConfig={styleConfig}
                face="front"
              />
            </div>
          )}

          <div className="mt-5 flex flex-col items-center gap-2.5">
            <button
              type="button"
              onClick={handleBreakSeal}
              disabled={isOpening}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-white text-sm font-bold shadow-md hover:opacity-95 hover:scale-[1.02] transition-all btn-press cursor-pointer disabled:opacity-60"
              style={{ backgroundColor: color }}
            >
              <MailOpen className="w-4 h-4" />
              <span>
                {isOpening
                  ? "Unfolding With Love..."
                  : "Tap Wax Seal to Open Your Letter"}
              </span>
            </button>
            <p className="text-[11px] text-[#9e7d77]">
              Drag to turn the envelope in 3D before breaking the seal
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-[#9e7d77]">
          <WishCatMascot mood="courier" themeColor={color} size="sm" />
          <span>Carried with purrs &amp; care by WishCat</span>
        </div>
      </div>
    );
  }

  // Stage 3: Full-Scale Opened Greeting Card Experience
  return (
    <div
      className="min-h-screen bg-dots py-6 sm:py-10 px-4 sm:px-6"
      style={{
        backgroundImage: `radial-gradient(at 20% 10%, ${color}20 0px, transparent 52%), radial-gradient(at 80% 85%, ${color}16 0px, transparent 52%)`,
      }}
    >
      {/* Top Floating Controls */}
      <div className="no-print max-w-3xl mx-auto mb-5 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 border border-[#f1ddd6] text-xs font-bold text-[#3b2624] hover:bg-white shadow-2xs transition-colors"
          >
            <Heart className="w-3.5 h-3.5 fill-current" style={{ color }} />
            <span>WishCat Studio</span>
          </Link>

          {targetDate && (
            <CountdownClock
              targetDate={targetDate}
              accentColor={color}
              variant="compact"
            />
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => fireCelebrationBurst(styleConfig.effectPreset, color)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 border border-[#f1ddd6] text-xs font-bold text-[#3b2624] hover:bg-white shadow-2xs transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" style={{ color }} />
            <span>Sprinkle Magic</span>
          </button>

          <button
            type="button"
            onClick={handleReplayDelivery}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 border border-[#f1ddd6] text-xs font-bold text-[#7c635e] hover:text-[#3b2624] hover:bg-white shadow-2xs transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Replay Pigeon</span>
          </button>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? "Unmute sound effects" : "Mute sound effects"}
            className="w-8 h-8 rounded-full bg-white/95 border border-[#f1ddd6] flex items-center justify-center text-[#7c635e] hover:text-[#3b2624] shadow-2xs cursor-pointer"
          >
            {muted ? (
              <VolumeX className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Main Unfolded Greeting Card */}
      <article className="animate-card-emerge print-card max-w-3xl mx-auto bg-white rounded-[32px] shadow-[0_24px_70px_rgba(165,94,86,0.14)] border border-[#f1ddd6] overflow-hidden paper-grain">
        {/* Decorative Header Banner */}
        <header
          className="relative px-6 py-10 sm:px-12 sm:py-14 text-white text-center overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${color}, ${color}CC)`,
          }}
        >
          <div
            className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-white/15 pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-20 -left-16 w-64 h-64 rounded-full bg-white/10 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col items-center">
            <div className="mb-4 drop-shadow-md">
              <WaxSeal
                design={styleConfig.sealDesign}
                color={color}
                size="md"
              />
            </div>

            <span className="inline-block px-3.5 py-1 rounded-full bg-white/25 backdrop-blur-xs text-[11px] font-bold uppercase tracking-[0.22em] mb-3">
              ♥ {occasionMeta.label}
              {card.age_or_years ? ` • ${card.age_or_years}` : ""} ♥
            </span>

            <h1 className="font-display text-3xl sm:text-5xl leading-tight break-words max-w-2xl">
              For {card.receiver_name}
            </h1>

            {card.sender_name && (
              <p className="font-handwriting text-2xl sm:text-3xl text-white/95 mt-2">
                With all my love from {card.sender_name}
              </p>
            )}
          </div>
        </header>

        {/* Card Content Body */}
        <div className="p-6 sm:p-10 lg:p-12 space-y-8 sm:space-y-10">
          {card.photo_urls && card.photo_urls.length > 0 && (
            <PhotoGallery
              photos={card.photo_urls}
              captions={styleConfig.photoCaptions}
              themeColor={color}
            />
          )}

          {/* Cozy Ruled Stationery Letter */}
          <section className="relative rounded-3xl stationery-ruled border border-[#f1ddd6] p-6 sm:p-9 shadow-2xs">
            <div className="flex items-center justify-between mb-5">
              <div
                className="w-12 h-1.5 rounded-full"
                style={{ backgroundColor: color }}
              />
              <Heart
                className="w-4 h-4 opacity-50"
                style={{ color }}
                fill={color}
              />
            </div>
            <p className="text-[#3b2624] text-base sm:text-lg lg:text-[19px] leading-[32px] whitespace-pre-wrap break-words">
              {card.message}
            </p>

            <div className="mt-7 pt-5 border-t border-[#f1ddd6] flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#9e7d77] font-bold">
                  With Love
                </p>
                <p className="font-handwriting text-2xl sm:text-3xl text-[#3b2624] mt-0.5">
                  {card.sender_name || "Someone Who Cares"}
                </p>
              </div>
              <span
                className="text-[11px] font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full"
                style={{
                  backgroundColor: `${color}15`,
                  color,
                }}
              >
                {styleConfig.deliveryNote || "Sealed With Love"}
              </span>
            </div>
          </section>

          {/* Interactive 3D Birthday Cake or Heartfelt Keepsake */}
          {styleConfig.showInteractiveWidget && (
            <div className="no-print">
              {occasionKey === "birthday" ? (
                <DynamicCake3D
                  receiverName={card.receiver_name}
                  ageOrYears={card.age_or_years}
                  themeColor={color}
                  effectPreset={styleConfig.effectPreset}
                  fallback={
                    <InteractiveCake
                      receiverName={card.receiver_name}
                      ageOrYears={card.age_or_years}
                      themeColor={color}
                      effectPreset={styleConfig.effectPreset}
                    />
                  }
                />
              ) : (
                <CelebrationEffects
                  occasion={occasionKey}
                  effectPreset={styleConfig.effectPreset}
                  themeColor={color}
                  receiverName={card.receiver_name}
                />
              )}
            </div>
          )}

          {/* Cozy Pettable WishCat Companion Corner */}
          <div className="no-print rounded-3xl border border-[#f1ddd6] bg-[#fffaf6] p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <span
                className="text-[11px] font-bold uppercase tracking-[0.18em]"
                style={{ color }}
              >
                WishCat Keepsake Buddy
              </span>
              <h3 className="font-display text-lg text-[#3b2624] mt-0.5">
                Need an extra smile today?
              </h3>
              <p className="text-xs text-[#7c635e]">
                Tap WishCat to hear a cozy purr and receive a pocketful of floating hearts.
              </p>
            </div>
            <WishCatMascot
              mood="celebrating"
              themeColor={color}
              size="md"
              caption="Tap to pet me!"
            />
          </div>

          {/* Send a Hug Back Reaction Bar */}
          <section className="no-print rounded-3xl border border-[#f1ddd6] bg-[#fffaf6] p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-lg sm:text-xl text-[#3b2624]">
                  Send a Hug Back
                </h3>
                <p className="text-xs text-[#7c635e]">
                  Tap a sweet sticker or leave a quick reply for{" "}
                  {card.sender_name || "the sender"}
                </p>
              </div>
              {reactionSentMsg && (
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                  ✓ {reactionSentMsg}
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {QUICK_REACTIONS.map((rx) => (
                <button
                  key={rx.label}
                  type="button"
                  disabled={sendingReaction}
                  onClick={() => void submitReaction(rx.emoji, rx.label)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#f1ddd6] text-xs sm:text-sm font-bold text-[#3b2624] hover:scale-105 transition-transform cursor-pointer shadow-2xs"
                >
                  <span>{rx.emoji}</span>
                  <span>{rx.label}</span>
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!replyNote.trim()) return;
                void submitReaction("💌", "Sweet Reply", replyNote);
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={replyNote}
                maxLength={160}
                onChange={(e) => setReplyNote(e.target.value)}
                placeholder="Write a sweet thank-you note back..."
                className="flex-1 px-3.5 py-2.5 rounded-2xl border border-[#f1ddd6] bg-white text-sm text-[#3b2624] placeholder:text-[#b49b95]"
              />
              <button
                type="submit"
                disabled={!replyNote.trim() || sendingReaction}
                className="px-4 py-2.5 rounded-2xl text-white text-sm font-bold inline-flex items-center gap-1.5 disabled:opacity-45 cursor-pointer shadow-xs"
                style={{ backgroundColor: color }}
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send</span>
              </button>
            </form>

            {reactions.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-[#f1ddd6]">
                {reactions.slice(-4).map((r) => (
                  <div
                    key={r.id}
                    className="flex items-center justify-between gap-2 text-xs bg-white rounded-2xl border border-[#f5e7e1] px-3.5 py-2.5"
                  >
                    <span className="text-[#3b2624] font-semibold">
                      <span className="mr-1.5">{r.emoji}</span>
                      {r.note ? `"${r.note}"` : r.label}
                    </span>
                    <span className="text-[#9e7d77]">
                      from {r.author || card.receiver_name}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Card Action Footer */}
        <footer className="no-print bg-[#fffaf6] border-t border-[#f1ddd6] px-6 py-5 sm:px-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-white border border-[#f1ddd6] text-[#3b2624] text-sm font-bold hover:bg-[#fff2ed] transition-colors btn-press cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Link Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy Keepsake Link</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-white border border-[#f1ddd6] text-[#3b2624] text-sm font-bold hover:bg-[#fff2ed] transition-colors btn-press cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Save Keepsake</span>
          </button>

          <Link
            href="/"
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl text-white text-sm font-bold hover:opacity-95 transition-opacity btn-press shadow-sm"
            style={{ backgroundColor: color }}
          >
            <Feather className="w-4 h-4" />
            <span>Write One Back</span>
          </Link>
        </footer>
      </article>

      <p className="no-print text-center mt-8 text-xs text-[#9e7d77]">
        Delivered with love &amp; purrs by WishCat
      </p>
    </div>
  );
}
