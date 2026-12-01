"use client";

import React, { useState } from "react";
import { Box, Mail, MailOpen, Sparkles, Stamp } from "lucide-react";
import { useCreator } from "@/context/CreatorContext";
import {
  EFFECT_OPTIONS,
  ENVELOPE_THEMES,
  OCCASION_MAP,
  SEAL_OPTIONS,
} from "@/lib/cardTemplates";
import { getCardTargetDate } from "@/lib/countdown";
import type { CardStyleConfig } from "@/types/card";
import CountdownClock from "@/components/countdown/CountdownClock";
import EnvelopeStage from "@/components/pigeon/EnvelopeStage";
import { DynamicEnvelope3D } from "@/components/three/ThreeScenes";

type PreviewTab = "envelope-3d" | "envelope-front" | "card-inside";

/**
 * Sticky live preview stage featuring interactive 3D WebGL envelope rotation,
 * flat calligraphy envelope inspection, live countdown preview, and inside card view.
 */
export default function LivePreviewPane() {
  const {
    receiverName,
    ageOrYears,
    occasion,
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
    message,
    photos,
    photoCaptions,
  } = useCreator();

  const [tab, setTab] = useState<PreviewTab>("envelope-3d");
  const [peekOpen, setPeekOpen] = useState(false);
  const [face3D, setFace3D] = useState<"back" | "front">("back");

  const styleConfig: CardStyleConfig = {
    envelopeStyle,
    sealDesign,
    effectPreset,
    deliveryNote,
    showInteractiveWidget,
    photoCaptions,
    eventDate,
    countdownLock,
    soundVibe,
  };

  const occasionMeta = OCCASION_MAP[occasion];
  const envTheme = ENVELOPE_THEMES[envelopeStyle];
  const sealLabel =
    SEAL_OPTIONS.find((s) => s.id === sealDesign)?.label ?? "Cat Paw";
  const effectLabel =
    EFFECT_OPTIONS.find((e) => e.id === effectPreset)?.label ?? "Confetti";

  const targetDate = eventDate ? getCardTargetDate(eventDate) : null;

  return (
    <div className="rounded-[30px] border border-[#f1ddd6] bg-white/95 backdrop-blur-sm card-cuddle overflow-hidden">
      {/* Preview Top Bar */}
      <div className="px-5 pt-5 pb-4 border-b border-[#f5e7e1] flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em]" style={{ color: themeColor }}>
            Live Preview
          </span>
          <h3 className="font-display text-lg text-[#3b2624]">
            Your Little Keepsake
          </h3>
        </div>

        {targetDate && (
          <CountdownClock
            targetDate={targetDate}
            accentColor={themeColor}
            variant="compact"
          />
        )}
      </div>

      {/* View Switcher Tabs */}
      <div className="px-5 pt-4">
        <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-[#fbf1ec]">
          <button
            type="button"
            onClick={() => {
              setTab("envelope-3d");
            }}
            className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              tab === "envelope-3d"
                ? "bg-white text-[#3b2624] shadow-2xs"
                : "text-[#7c635e] hover:text-[#3b2624]"
            }`}
          >
            <Box className="w-3.5 h-3.5" />
            3D Envelope
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("envelope-front");
              setPeekOpen(false);
            }}
            className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              tab === "envelope-front"
                ? "bg-white text-[#3b2624] shadow-2xs"
                : "text-[#7c635e] hover:text-[#3b2624]"
            }`}
          >
            <Mail className="w-3.5 h-3.5" />
            Address
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("card-inside");
              setPeekOpen(false);
            }}
            className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              tab === "card-inside"
                ? "bg-white text-[#3b2624] shadow-2xs"
                : "text-[#7c635e] hover:text-[#3b2624]"
            }`}
          >
            <MailOpen className="w-3.5 h-3.5" />
            Inside Card
          </button>
        </div>
      </div>

      {/* Interactive Stage Surface */}
      <div className="p-5 sm:p-6">
        {tab === "envelope-3d" && (
          <div className="space-y-3 step-enter">
            <DynamicEnvelope3D
              themeColor={themeColor}
              envelopeStyle={envelopeStyle}
              sealDesign={sealDesign}
              face={face3D}
              isOpening={peekOpen}
              interactive
              onBreakSeal={() => setPeekOpen((p) => !p)}
              className="w-full h-[290px] sm:h-[320px] rounded-2xl bg-gradient-to-b from-[#fff7f3] to-[#fceee7] border border-[#f2dfd7]"
              fallback={
                <EnvelopeStage
                  receiverName={receiverName}
                  senderName={senderName}
                  occasion={occasion}
                  themeColor={themeColor}
                  styleConfig={styleConfig}
                  face={face3D}
                  isOpening={peekOpen}
                  sealState={peekOpen ? "broken" : "intact"}
                  interactiveSeal
                  onBreakSeal={() => setPeekOpen((p) => !p)}
                  previewMessage={message}
                  compact
                />
              }
            />

            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setFace3D((f) => (f === "back" ? "front" : "back"))}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#fff8f4] border border-[#f1ddd6] text-xs font-bold text-[#3b2624] hover:bg-[#fff0ea] cursor-pointer"
              >
                <Stamp className="w-3.5 h-3.5" />
                {face3D === "back" ? "Flip to Front" : "Flip to Wax Seal"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setFace3D("back");
                  setPeekOpen((p) => !p);
                }}
                className="px-4 py-1.5 rounded-full text-xs font-bold text-white cursor-pointer shadow-xs"
                style={{ backgroundColor: themeColor }}
              >
                {peekOpen ? "Close 3D Flap" : "Peek Inside Envelope"}
              </button>
            </div>
            <p className="text-center text-[11px] text-[#9e7d77]">
              Drag to spin in 3D • Tap the wax seal to pop open the letter
            </p>
          </div>
        )}

        {tab === "envelope-front" && (
          <div className="py-3 step-enter">
            <EnvelopeStage
              receiverName={receiverName}
              senderName={senderName}
              occasion={occasion}
              themeColor={themeColor}
              styleConfig={styleConfig}
              face="front"
              compact
            />
            <p className="text-center text-xs text-[#9e7d77] mt-4">
              Handwritten calligraphy addressing &amp; WishCat first-class stamp
            </p>
          </div>
        )}

        {tab === "card-inside" && (
          <div className="rounded-3xl overflow-hidden border border-[#f1ddd6] bg-white shadow-sm step-enter">
            <div
              className="p-5 text-white text-center relative overflow-hidden"
              style={{
                background: `linear-gradient(135deg, ${themeColor}, ${themeColor}CC)`,
              }}
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-90">
                ♥ {occasionMeta.label} ♥
              </p>
              <h4 className="font-display text-2xl mt-1 break-words">
                For {receiverName.trim() || "Someone Special"}
                {ageOrYears ? ` — ${ageOrYears}` : ""}
              </h4>
              {senderName.trim() && (
                <p className="font-handwriting text-lg opacity-95 mt-0.5">
                  With love from {senderName}
                </p>
              )}
            </div>

            {photos.length > 0 && (
              <div className="relative bg-[#fffaf6] p-3 pb-2">
                <div className="bg-white p-2 rounded-xl border border-[#f1ddd6] shadow-2xs">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photos[0]}
                    alt="Cover preview"
                    className="w-full h-40 object-cover rounded-lg"
                  />
                  {photoCaptions[0]?.trim() && (
                    <p className="font-handwriting text-lg text-center text-[#5a3b37] mt-1.5">
                      {photoCaptions[0]}
                    </p>
                  )}
                </div>
              </div>
            )}

            <div className="p-5 space-y-3 stationery-ruled">
              <p className="text-sm text-[#4a302c] leading-[32px] whitespace-pre-wrap break-words line-clamp-5">
                {message.trim() ||
                  "Start writing your sweet note in Step 2 — it will bloom right here inside your letter."}
              </p>

              {photos.length > 1 && (
                <p className="text-xs font-semibold text-[#9e7d77]">
                  + {photos.length - 1} more Polaroid{photos.length > 2 ? "s" : ""} tucked inside
                </p>
              )}

              {showInteractiveWidget && (
                <div
                  className="rounded-2xl px-3.5 py-2 text-xs font-bold flex items-center gap-2 bg-white/90 border"
                  style={{
                    borderColor: `${themeColor}33`,
                    color: themeColor,
                  }}
                >
                  <Sparkles className="w-3.5 h-3.5 flex-shrink-0" />
                  Includes {occasionMeta.widgetTitle}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Live Metadata Footer */}
      <div className="px-5 py-3.5 bg-[#fff8f4] border-t border-[#f5e7e1] flex flex-wrap items-center justify-between gap-2 text-xs text-[#7c635e]">
        <span>
          Paper: <strong className="text-[#3b2624]">{envTheme.name}</strong>
        </span>
        <span>
          Seal: <strong className="text-[#3b2624]">{sealLabel}</strong>
        </span>
        <span>
          Magic: <strong className="text-[#3b2624]">{effectLabel}</strong>
        </span>
        <span>
          Memories: <strong className="text-[#3b2624]">{photos.length}/10</strong>
        </span>
      </div>
    </div>
  );
}
