"use client";

import React from "react";
import { ENVELOPE_THEMES, OCCASION_MAP } from "@/lib/cardTemplates";
import { CAT_IMAGES } from "@/lib/catImages";
import type { CardStyleConfig, Occasion } from "@/types/card";
import WaxSeal from "./WaxSeal";

interface EnvelopeStageProps {
  receiverName: string;
  senderName?: string | null;
  occasion: Occasion | string;
  themeColor: string;
  styleConfig: CardStyleConfig;
  face?: "front" | "back";
  isOpening?: boolean;
  sealState?: "intact" | "stamping" | "broken";
  interactiveSeal?: boolean;
  onBreakSeal?: () => void;
  compact?: boolean;
  previewMessage?: string;
}

/**
 * Tactile 3D interactive stationery envelope supporting front addressed calligraphy
 * and back 3D flap + wax seal opening animation.
 */
export default function EnvelopeStage({
  receiverName,
  senderName,
  occasion,
  themeColor,
  styleConfig,
  face = "back",
  isOpening = false,
  sealState = "intact",
  interactiveSeal = false,
  onBreakSeal,
  compact = false,
  previewMessage,
}: EnvelopeStageProps) {
  const theme =
    ENVELOPE_THEMES[styleConfig.envelopeStyle] ?? ENVELOPE_THEMES["ivory-linen"];
  const occasionMeta =
    OCCASION_MAP[(occasion as Occasion) || "general"] ?? OCCASION_MAP.general;

  const displayReceiver = receiverName.trim() || "Someone Special";
  const displaySender = senderName?.trim() || "A Secret Admirer";

  const containerSize = compact
    ? "w-full max-w-[420px] aspect-[1.48/1]"
    : "w-full max-w-[540px] aspect-[1.46/1]";

  if (face === "front") {
    return (
      <div
        className={`relative mx-auto ${containerSize} rounded-2xl shadow-[0_24px_60px_rgba(27,25,23,0.16)] overflow-hidden transition-all duration-500 paper-grain border`}
        style={{
          backgroundColor: theme.paperBg,
          borderColor: theme.borderColor,
          color: theme.inkColor,
        }}
      >
        {/* Optional airmail perimeter ribbon */}
        {theme.hasAirmailTrim && (
          <div className="absolute inset-0 p-1.5 pointer-events-none">
            <div className="w-full h-full rounded-xl border-4 border-transparent airmail-trim opacity-80 p-[5px]">
              <div
                className="w-full h-full rounded-lg"
                style={{ backgroundColor: theme.paperBg }}
              />
            </div>
          </div>
        )}

        {/* Midnight gold subtle inner hairline frame */}
        {theme.isDark && (
          <div
            className="absolute inset-3 rounded-xl border pointer-events-none"
            style={{ borderColor: `${themeColor}55` }}
          />
        )}

        <div className="relative z-10 h-full flex flex-col justify-between p-5 sm:p-7">
          {/* Top Row: Return address + Postage Stamp & Postmark */}
          <div className="flex items-start justify-between gap-3">
            <div className="max-w-[58%]">
              <p
                className="text-[10px] uppercase tracking-[0.2em] font-semibold"
                style={{ color: theme.mutedInk }}
              >
                Pigeon Post • From
              </p>
              <p className="font-handwriting text-lg sm:text-xl leading-tight truncate mt-0.5">
                {displaySender}
              </p>
            </div>

            {/* Stamp + Postmark Stamp */}
            <div className="relative flex items-center">
              {/* Circular Ink Postmark overlapping stamp */}
              <div
                className="hidden sm:flex flex-col items-center justify-center w-14 h-14 rounded-full border border-dashed -mr-3 z-10 rotate-[-12deg] text-[7px] font-bold tracking-wider uppercase text-center leading-tight opacity-75"
                style={{
                  borderColor: theme.isDark ? "#E5C17B" : themeColor,
                  color: theme.isDark ? "#E5C17B" : themeColor,
                }}
              >
                <span>WishCat</span>
                <span className="text-[6px] opacity-80">Air Mail</span>
                <span>{occasionMeta.label}</span>
              </div>

              {/* Perforated Postage Stamp */}
              <div
                className="w-14 h-16 sm:w-16 sm:h-[74px] rounded-md p-1 shadow-sm border-2 border-dashed flex flex-col items-center justify-between"
                style={{
                  backgroundColor: theme.paperSecondary,
                  borderColor: theme.borderColor,
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={CAT_IMAGES.mascot}
                  alt="WishCat stamp"
                  className="w-full h-10 sm:h-11 object-cover rounded-sm"
                />
                <span
                  className="text-[8px] font-bold tracking-widest uppercase"
                  style={{ color: theme.mutedInk }}
                >
                  ★ 1ST CLASS
                </span>
              </div>
            </div>
          </div>

          {/* Center Handwritten Recipient Addressing */}
          <div className="my-auto text-center px-3">
            <span
              className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-widest mb-2"
              style={{
                backgroundColor: `${themeColor}1c`,
                color: theme.isDark ? "#F7D08A" : themeColor,
              }}
            >
              {styleConfig.deliveryNote || "Special Delivery"}
            </span>
            <p
              className={`font-handwriting ${
                compact ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl"
              } font-bold leading-none break-words`}
            >
              For {displayReceiver}
            </p>
            <div
              className="mx-auto mt-2.5 h-[1.5px] w-36 rounded-full opacity-40"
              style={{ backgroundColor: themeColor }}
            />
          </div>

          {/* Bottom Strip */}
          <div className="flex items-center justify-between text-[10px] uppercase tracking-widest opacity-70">
            <span style={{ color: theme.mutedInk }}>
              {occasionMeta.label} Edition
            </span>
            <span style={{ color: theme.mutedInk }}>
              Carried by WishCat Pigeon
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Back Sealed Face with 3D Opening Flap & Wax Seal
  return (
    <div className={`relative mx-auto ${containerSize} perspective-1200 select-none`}>
      {/* Emerging Card Preview sliding up when opening */}
      <div
        className={`absolute inset-x-4 sm:inset-x-6 top-3 rounded-xl border shadow-lg transition-all duration-700 ease-out overflow-hidden ${
          isOpening
            ? "-translate-y-16 sm:-translate-y-24 opacity-100 z-20"
            : "translate-y-4 opacity-0 z-0 pointer-events-none"
        }`}
        style={{
          backgroundColor: "#FFFFFF",
          borderColor: theme.borderColor,
          height: "76%",
        }}
      >
        <div
          className="h-3 w-full"
          style={{ backgroundColor: themeColor }}
        />
        <div className="p-4 sm:p-5 text-center">
          <p
            className="text-[10px] uppercase tracking-[0.2em] font-bold mb-1"
            style={{ color: themeColor }}
          >
            ♥ {occasionMeta.label} Letter ♥
          </p>
          <p className="font-display text-lg sm:text-2xl text-[#3b2624] truncate">
            For {displayReceiver}
          </p>
          {previewMessage && (
            <p className="text-xs sm:text-sm text-[#7c635e] mt-1.5 line-clamp-2">
              {previewMessage}
            </p>
          )}
        </div>
      </div>

      {/* Envelope Body */}
      <div
        className="relative w-full h-full rounded-2xl shadow-[0_26px_65px_rgba(27,25,23,0.2)] overflow-visible border transition-colors duration-300"
        style={{
          backgroundColor: theme.linerBg,
          borderColor: theme.borderColor,
        }}
      >
        {/* Inside pocket depth */}
        <div
          className="absolute inset-0 rounded-2xl overflow-hidden paper-grain"
          style={{ backgroundColor: theme.linerBg }}
        >
          {/* Left folded flap */}
          <div
            className="absolute inset-0"
            style={{
              clipPath: "polygon(0 0, 52% 52%, 0 100%)",
              backgroundColor: theme.paperSecondary,
              boxShadow: "inset -2px 0 8px rgba(0,0,0,0.06)",
            }}
          />
          {/* Right folded flap */}
          <div
            className="absolute inset-0"
            style={{
              clipPath: "polygon(100% 0, 48% 52%, 100% 100%)",
              backgroundColor: theme.paperSecondary,
              boxShadow: "inset 2px 0 8px rgba(0,0,0,0.06)",
            }}
          />
          {/* Bottom triangular pocket */}
          <div
            className="absolute inset-0 z-10"
            style={{
              clipPath: "polygon(0 100%, 50% 42%, 100% 100%)",
              backgroundColor: theme.paperBg,
              filter: "drop-shadow(0 -3px 6px rgba(0,0,0,0.07))",
            }}
          />

          {/* Bottom handwritten label */}
          <div className="absolute inset-x-0 bottom-3.5 sm:bottom-5 z-20 text-center px-4 pointer-events-none">
            <p
              className="font-handwriting text-xl sm:text-2xl font-bold truncate"
              style={{ color: theme.inkColor }}
            >
              For {displayReceiver}
            </p>
            <p
              className="text-[10px] uppercase tracking-[0.18em] mt-0.5"
              style={{ color: theme.mutedInk }}
            >
              {styleConfig.deliveryNote || "Special Delivery"} • From{" "}
              {displaySender}
            </p>
          </div>
        </div>

        {/* 3D Hinged Top Flap */}
        <div
          className="absolute inset-x-0 top-0 h-[58%] origin-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] preserve-3d pointer-events-none"
          style={{
            transform: isOpening ? "rotateX(176deg)" : "rotateX(0deg)",
            zIndex: isOpening ? 5 : 30,
          }}
        >
          {/* Outer Flap */}
          <div
            className="absolute inset-0 backface-hidden"
            style={{
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              backgroundColor: theme.flapBg,
              filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.09))",
            }}
          />
          {/* Inner Liner visible once flipped open */}
          <div
            className="absolute inset-0 backface-hidden"
            style={{
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              backgroundColor: theme.linerBg,
              transform: "rotateX(180deg)",
            }}
          />
        </div>

        {/* Wax Seal anchored at the flap tip */}
        <div
          className={`absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 z-40 transition-all duration-300 ${
            isOpening ? "opacity-0 scale-110 pointer-events-none" : "opacity-100"
          }`}
        >
          <WaxSeal
            design={styleConfig.sealDesign}
            color={themeColor}
            state={sealState}
            size={compact ? "md" : "lg"}
            interactive={interactiveSeal}
            onClick={onBreakSeal}
          />
        </div>
      </div>
    </div>
  );
}
