"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import QRCode from "qrcode";
import {
  ArrowLeft,
  CalendarPlus,
  Check,
  Copy,
  Download,
  ExternalLink,
  Heart,
  Lock,
  Mail,
  Plus,
  Share2,
} from "lucide-react";
import { useBirthdays } from "@/context/BirthdayContext";
import { useCreator } from "@/context/CreatorContext";
import {
  EFFECT_OPTIONS,
  ENVELOPE_THEMES,
  OCCASION_MAP,
  SEAL_OPTIONS,
} from "@/lib/cardTemplates";
import { buildGoogleCalendarQuickAddUrl } from "@/lib/googleCalendar";
import { playPigeonChime, playSealCrack } from "@/lib/soundEffects";
import type { CardStyleConfig } from "@/types/card";
import WishCatMascot from "@/components/mascot/WishCatMascot";
import PigeonDeliveryAnimation from "@/components/pigeon/PigeonDeliveryAnimation";
import { DynamicPigeon3D } from "@/components/three/ThreeScenes";

interface Props {
  onBack: () => void;
  onRestart: () => void;
}

export default function StepPreview({ onBack, onRestart }: Props) {
  const {
    receiverName,
    ageOrYears,
    message,
    occasion,
    tone,
    photos,
    photoCaptions,
    senderName,
    themeColor,
    envelopeStyle,
    sealDesign,
    effectPreset,
    deliveryNote,
    showInteractiveWidget,
    eventDate,
    countdownLock,
    soundVibe,
    saveToCalendar,
    createdSharePath,
    setCreatedSharePath,
    isSubmitting,
    setIsSubmitting,
    submitError,
    setSubmitError,
    reset,
  } = useCreator();

  const { addBirthday, googleStatus } = useBirthdays();

  const [copied, setCopied] = useState(false);
  const [dispatching, setDispatching] = useState(false);
  const [pendingSharePath, setPendingSharePath] = useState<string | null>(null);
  const [calendarSavedMsg, setCalendarSavedMsg] = useState<string | null>(null);
  const [qrState, setQrState] = useState<{ url: string; dataUrl: string } | null>(
    null
  );

  const origin = useSyncExternalStore(
    () => () => {},
    () => (typeof window !== "undefined" ? window.location.origin : ""),
    () => ""
  );

  const canNativeShare = useSyncExternalStore(
    () => () => {},
    () =>
      typeof navigator !== "undefined" &&
      typeof navigator.share === "function",
    () => false
  );

  const styleConfig: CardStyleConfig = {
    envelopeStyle,
    sealDesign,
    effectPreset,
    deliveryNote,
    showInteractiveWidget,
    photoCaptions: photoCaptions.slice(0, photos.length),
    eventDate: eventDate || undefined,
    countdownLock: Boolean(eventDate && countdownLock),
    soundVibe,
  };

  const occasionMeta = OCCASION_MAP[occasion];
  const envTheme = ENVELOPE_THEMES[envelopeStyle];
  const sealLabel =
    SEAL_OPTIONS.find((s) => s.id === sealDesign)?.label ?? "Cat Paw";
  const effectLabel =
    EFFECT_OPTIONS.find((e) => e.id === effectPreset)?.label ?? "Confetti";

  const shareUrl = createdSharePath ? `${origin}${createdSharePath}` : null;
  const qrDataUrl = qrState && qrState.url === shareUrl ? qrState.dataUrl : null;

  useEffect(() => {
    if (!shareUrl) return;
    let active = true;
    QRCode.toDataURL(shareUrl, {
      width: 240,
      margin: 2,
      color: { dark: "#1b1917", light: "#ffffff" },
    })
      .then((dataUrl) => {
        if (active) setQrState({ url: shareUrl, dataUrl });
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [shareUrl]);

  useEffect(() => {
    if (!dispatching) return;
    playSealCrack();
    const soundTimer = setTimeout(() => playPigeonChime(), 900);
    const doneTimer = setTimeout(() => {
      setDispatching(false);
      if (pendingSharePath) {
        setCreatedSharePath(pendingSharePath);
        setPendingSharePath(null);
      }
    }, 2600);
    return () => {
      clearTimeout(soundTimer);
      clearTimeout(doneTimer);
    };
  }, [dispatching, pendingSharePath, setCreatedSharePath]);

  const handleCreate = async () => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const body: Record<string, unknown> = {
        receiver_name: receiverName.trim(),
        message: message.trim(),
        occasion,
        tone,
        sender_name: senderName.trim() || undefined,
        theme_color: themeColor,
        card_style: styleConfig,
      };

      if (ageOrYears !== "") {
        body.age_or_years = Number(ageOrYears);
      }

      if (photos.length > 0) {
        body.photo_base64_list = photos;
      }

      const res = await fetch("/api/cards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = (await res.json()) as {
        success?: boolean;
        sharePath?: string;
        error?: string;
      };

      if (!res.ok || !data.success || !data.sharePath) {
        setSubmitError(
          data.error ?? "Something went wrong creating your card. Please try again."
        );
        return;
      }

      // Optionally record the event into Birthday Radar & Google Calendar
      if (eventDate && saveToCalendar) {
        const calRes = await addBirthday({
          name: receiverName.trim(),
          date: eventDate,
          birthYear:
            ageOrYears && occasion === "birthday"
              ? new Date(eventDate).getFullYear() - Number(ageOrYears)
              : null,
          occasion,
          cardUrl: `${origin}${data.sharePath}`,
          syncToGoogle: googleStatus.connected,
        });
        if (calRes.syncedToGoogle) {
          setCalendarSavedMsg("Synced yearly reminder to Google Calendar!");
        } else if (calRes.savedLocally) {
          setCalendarSavedMsg("Added to your WishCat Birthday Radar!");
        }
      }

      setPendingSharePath(data.sharePath);
      setDispatching(true);
    } catch {
      setSubmitError("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopy = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {}
  };

  const handleNativeShare = async () => {
    if (!shareUrl || !navigator.share) return;
    try {
      await navigator.share({
        title: `Special WishCat Delivery for ${receiverName}`,
        text: `A 3D carrier pigeon has a wax-sealed ${occasionMeta.label.toLowerCase()} card for ${receiverName}!`,
        url: shareUrl,
      });
    } catch {}
  };

  const handleCreateAnother = () => {
    reset();
    onRestart();
  };

  if (dispatching) {
    return (
      <div className="space-y-4">
        <div
          className="relative rounded-3xl overflow-hidden border border-[#f1ddd6] p-6 text-center"
          style={{
            background: `linear-gradient(180deg, #EAF4FD 0%, ${themeColor}1C 60%, #FFF7F0 100%)`,
          }}
        >
          <DynamicPigeon3D
            mode="dispatch"
            themeColor={themeColor}
            envelopeBg={envTheme.paperBg}
            className="w-full h-[320px] sm:h-[360px]"
            fallback={
              <PigeonDeliveryAnimation
                variant="dispatch"
                receiverName={receiverName}
                senderName={senderName}
                occasion={occasion}
                themeColor={themeColor}
                styleConfig={styleConfig}
                onComplete={() => {
                  setDispatching(false);
                  if (pendingSharePath) {
                    setCreatedSharePath(pendingSharePath);
                    setPendingSharePath(null);
                  }
                }}
              />
            }
          />
          <h3 className="font-display text-2xl text-[#3b2624] mt-2">
            Our Little Pigeon Is Taking Flight!
          </h3>
          <p className="text-sm text-[#7c635e] mt-1">
            Carrying your wax-sealed hug across the clouds to {receiverName}
          </p>
          <button
            type="button"
            onClick={() => {
              setDispatching(false);
              if (pendingSharePath) {
                setCreatedSharePath(pendingSharePath);
                setPendingSharePath(null);
              }
            }}
            className="mt-4 px-4 py-1.5 rounded-full bg-white border border-[#f1ddd6] text-xs font-bold text-[#7c635e] hover:text-[#3b2624] cursor-pointer"
          >
            Peek at delivery pass →
          </button>
        </div>
      </div>
    );
  }

  const quickCalUrl = buildGoogleCalendarQuickAddUrl({
    title: `🎂 ${receiverName}'s ${occasionMeta.label} (WishCat)`,
    date: eventDate || new Date().toISOString().slice(0, 10),
    details: shareUrl ? `WishCat Card Link: ${shareUrl}` : undefined,
  });

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span
            className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em]"
            style={{ color: themeColor }}
          >
            <Heart className="w-3 h-3 fill-current" />
            {shareUrl ? "Sealed & Sent With Love" : "Step 4 of 4"}
          </span>
          <h2 className="font-display text-2xl sm:text-3xl text-[#3b2624] mt-1">
            {shareUrl
              ? "Your Little Pigeon Is On Its Way!"
              : "Seal & Send With Love"}
          </h2>
          <p className="text-[#7c635e] text-sm mt-1">
            {shareUrl
              ? `Share this private keepsake link with ${receiverName} so they can break the wax seal.`
              : "Take one last peek at your keepsake on the right, then send our courier pigeon flying."}
          </p>
        </div>

        <WishCatMascot
          mood={shareUrl ? "celebrating" : "courier"}
          themeColor={themeColor}
          size="sm"
          className="hidden sm:inline-flex flex-shrink-0"
        />
      </div>

      {/* Pre-Send Review Checklist */}
      {!shareUrl && (
        <div className="rounded-3xl border border-[#f1ddd6] bg-[#fffaf6] p-5 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-[#9e7d77] font-bold">
                For
              </span>
              <span className="font-bold text-[#3b2624] break-words">
                {receiverName}
                {ageOrYears ? ` (${ageOrYears})` : ""}
              </span>
            </div>
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-[#9e7d77] font-bold">
                Occasion &amp; Mood
              </span>
              <span className="font-bold text-[#3b2624] capitalize">
                {occasionMeta.label} • {tone}
              </span>
            </div>
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-[#9e7d77] font-bold">
                Paper
              </span>
              <span className="font-bold text-[#3b2624]">{envTheme.name}</span>
            </div>
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-[#9e7d77] font-bold">
                Wax Seal
              </span>
              <span className="font-bold text-[#3b2624]">{sealLabel}</span>
            </div>
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-[#9e7d77] font-bold">
                Magic Burst
              </span>
              <span className="font-bold text-[#3b2624]">{effectLabel}</span>
            </div>
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-[#9e7d77] font-bold">
                Polaroids
              </span>
              <span className="font-bold text-[#3b2624]">
                {photos.length} attached
              </span>
            </div>
          </div>

          {eventDate && (
            <div className="flex items-center gap-2 text-xs font-semibold text-[#3b2624] bg-white rounded-2xl border border-[#f1ddd6] px-3.5 py-2.5">
              <Lock className="w-3.5 h-3.5" style={{ color: themeColor }} />
              <span>
                {countdownLock
                  ? `Kept safely sealed until ${eventDate}`
                  : `Shows live countdown to ${eventDate}`}
              </span>
            </div>
          )}

          <div className="border-t border-[#f1ddd6] pt-3">
            <span className="block text-[11px] uppercase tracking-wider text-[#9e7d77] font-bold mb-1">
              Your Letter
            </span>
            <p className="text-sm text-[#5a3b37] line-clamp-3 whitespace-pre-wrap">
              {message}
            </p>
          </div>
        </div>
      )}

      {submitError && (
        <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 text-sm text-rose-700 font-semibold">
          {submitError}
        </div>
      )}

      {/* Sent Air-Mail Love Postcard Pass */}
      {shareUrl && (
        <div className="relative rounded-3xl border border-[#f1ddd6] bg-[#fffaf6] p-5 sm:p-6 space-y-5 step-enter overflow-hidden">
          <div className="h-2 absolute inset-x-0 top-0 airmail-trim opacity-85" />

          <div className="flex items-center gap-4 pt-1">
            <WishCatMascot
              mood="celebrating"
              themeColor={themeColor}
              size="sm"
              className="flex-shrink-0"
            />
            <div>
              <p className="text-base font-extrabold text-[#3b2624]">
                Wrapped With Love for {receiverName}!
              </p>
              <p className="text-xs text-[#7c635e] mt-0.5">
                {calendarSavedMsg ??
                  "When they tap this link, our little 3D pigeon delivers your wax-sealed envelope across the screen."}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              value={shareUrl}
              readOnly
              aria-label="Shareable card link"
              onClick={(e) => e.currentTarget.select()}
              className="flex-1 px-3.5 py-2.5 rounded-2xl border border-[#f1ddd6] bg-white text-sm text-[#5a3b37] font-mono"
            />
            <button
              type="button"
              onClick={handleCopy}
              className="px-5 py-2.5 rounded-2xl text-sm font-bold text-white transition-all cursor-pointer btn-press inline-flex items-center justify-center gap-2 shadow-xs"
              style={{ backgroundColor: themeColor }}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy Link
                </>
              )}
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-5 pt-2 border-t border-[#f1ddd6]">
            {qrDataUrl && (
              <div className="flex flex-col items-center gap-1.5 bg-white p-3 rounded-2xl border border-[#f1ddd6] shadow-2xs flex-shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={qrDataUrl}
                  alt="QR code to open card"
                  className="w-28 h-28"
                />
                <a
                  href={qrDataUrl}
                  download={`wishcat-${receiverName.toLowerCase().replace(/\s+/g, "-") || "card"}.png`}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#7c635e] hover:text-[#3b2624]"
                >
                  <Download className="w-3 h-3" />
                  Save QR Keepsake
                </a>
              </div>
            )}

            <div className="flex-1 w-full space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#7c635e]">
                Send With Care
              </p>
              <div className="flex flex-wrap gap-2">
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(
                    `💌 I sent you a little WishCat love letter! Tap to break the wax seal: ${shareUrl}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-2xl bg-[#25D366]/12 text-[#128C7E] text-xs font-bold hover:bg-[#25D366]/20 transition-colors"
                >
                  WhatsApp
                </a>
                <a
                  href={`mailto:?subject=${encodeURIComponent(
                    `A Special Carrier Pigeon Letter for ${receiverName}`
                  )}&body=${encodeURIComponent(
                    `Open your wax-sealed WishCat letter here:\n${shareUrl}`
                  )}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-white border border-[#f1ddd6] text-[#3b2624] text-xs font-bold hover:bg-[#fff2ed] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Email
                </a>
                <a
                  href={quickCalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-white border border-[#f1ddd6] text-[#3b2624] text-xs font-bold hover:bg-[#fff2ed] transition-colors"
                >
                  <CalendarPlus className="w-3.5 h-3.5 text-[#67A0E0]" />
                  Google Cal
                </a>
                {canNativeShare && (
                  <button
                    type="button"
                    onClick={handleNativeShare}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-white border border-[#f1ddd6] text-[#3b2624] text-xs font-bold hover:bg-[#fff2ed] transition-colors cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    More
                  </button>
                )}
              </div>

              <a
                href={createdSharePath!}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold pt-1 hover:underline"
                style={{ color: themeColor }}
              >
                <span>Watch Their Unboxing Experience</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Action Footer */}
      <div className="flex gap-3 pt-1">
        {!createdSharePath ? (
          <>
            <button
              type="button"
              onClick={onBack}
              disabled={isSubmitting}
              className="px-5 py-3.5 rounded-2xl border border-[#f1ddd6] text-[#5a3b37] font-bold hover:bg-[#fff2ed] transition-colors btn-press cursor-pointer inline-flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
            <button
              type="button"
              onClick={handleCreate}
              disabled={isSubmitting}
              className="flex-1 py-3.5 px-6 rounded-2xl text-white font-bold transition-all hover:opacity-95 btn-press disabled:opacity-50 cursor-pointer inline-flex items-center justify-center gap-2 shadow-sm"
              style={{ backgroundColor: themeColor }}
            >
              <Heart className="w-4 h-4 fill-current" />
              <span>
                {isSubmitting
                  ? "Summoning Your Pigeon..."
                  : "Send Your Pigeon With Love"}
              </span>
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={handleCreateAnother}
            className="w-full py-3.5 px-6 rounded-2xl text-white font-bold transition-all hover:opacity-95 btn-press cursor-pointer inline-flex items-center justify-center gap-2 shadow-sm"
            style={{ backgroundColor: themeColor }}
          >
            <Plus className="w-4 h-4" />
            <span>Write Another Loving Card</span>
          </button>
        )}
      </div>
    </div>
  );
}
