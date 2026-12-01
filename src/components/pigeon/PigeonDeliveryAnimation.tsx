"use client";

import React, { useEffect, useState } from "react";
import { ENVELOPE_THEMES } from "@/lib/cardTemplates";
import { playPigeonChime, playSealCrack } from "@/lib/soundEffects";
import type { CardStyleConfig, Occasion } from "@/types/card";
import CarrierPigeonSVG from "./CarrierPigeonSVG";
import EnvelopeStage from "./EnvelopeStage";

interface PigeonDeliveryAnimationProps {
  variant: "dispatch" | "arrival";
  receiverName: string;
  senderName?: string | null;
  occasion: Occasion | string;
  themeColor: string;
  styleConfig: CardStyleConfig;
  onComplete: () => void;
}

/**
 * Scenic animated carrier pigeon stage for both sending (folding + sealing + takeoff)
 * and receiving (pigeon gliding in to deliver the sealed envelope).
 */
export default function PigeonDeliveryAnimation({
  variant,
  receiverName,
  senderName,
  occasion,
  themeColor,
  styleConfig,
  onComplete,
}: PigeonDeliveryAnimationProps) {
  const [phase, setPhase] = useState<"sealing" | "flying">("sealing");

  const theme =
    ENVELOPE_THEMES[styleConfig.envelopeStyle] ?? ENVELOPE_THEMES["ivory-linen"];
  const displayReceiver = receiverName.trim() || "Someone Special";

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (variant === "dispatch") {
      if (prefersReduced) {
        const fastTimer = setTimeout(onComplete, 350);
        return () => clearTimeout(fastTimer);
      }

      playSealCrack();
      const flyTimer = setTimeout(() => {
        setPhase("flying");
        playPigeonChime();
      }, 1050);
      const doneTimer = setTimeout(() => {
        onComplete();
      }, 3350);

      return () => {
        clearTimeout(flyTimer);
        clearTimeout(doneTimer);
      };
    }

    // variant === "arrival"
    if (prefersReduced) {
      const fastTimer = setTimeout(onComplete, 250);
      return () => clearTimeout(fastTimer);
    }

    const doneTimer = setTimeout(() => {
      onComplete();
    }, 2200);

    return () => clearTimeout(doneTimer);
  }, [variant, onComplete]);

  return (
    <div
      className="relative w-full min-h-[380px] sm:min-h-[440px] rounded-3xl overflow-hidden border border-[#f1ddd6] flex flex-col items-center justify-center px-6 py-10 text-center shadow-inner"
      style={{
        background: `linear-gradient(180deg, #EAF4FD 0%, ${themeColor}1C 58%, #FFF7F0 100%)`,
      }}
    >
      {/* Drifting Stylized Clouds & Tiny Hearts */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="animate-cloud-drift absolute top-8 left-[8%] w-28 h-9 rounded-full bg-white/80 blur-[1px] shadow-sm" />
        <div className="animate-cloud-drift absolute top-20 right-[10%] w-36 h-10 rounded-full bg-white/75 blur-[1px]" />
        <div className="animate-cloud-drift absolute bottom-16 left-[18%] w-24 h-7 rounded-full bg-white/65" />

        <span
          className="absolute top-12 left-[28%] text-xs opacity-65"
          style={{ color: themeColor }}
        >
          ♥
        </span>
        <span
          className="absolute top-28 right-[26%] text-sm opacity-50"
          style={{ color: themeColor }}
        >
          ✦
        </span>
        <span
          className="absolute bottom-24 right-[18%] text-xs opacity-60"
          style={{ color: themeColor }}
        >
          ♥
        </span>
      </div>

      {/* Main Scenic Stage */}
      {variant === "dispatch" ? (
        <div className="relative z-10 w-full max-w-md flex flex-col items-center">
          {phase === "sealing" ? (
            <div className="w-full step-enter">
              <EnvelopeStage
                receiverName={displayReceiver}
                senderName={senderName}
                occasion={occasion}
                themeColor={themeColor}
                styleConfig={styleConfig}
                face="back"
                sealState="stamping"
                compact
              />
              <p className="mt-5 font-display text-xl sm:text-2xl text-[#3b2624]">
                Sealing your hug with warm wax...
              </p>
              <p className="text-sm text-[#7c635e] mt-1">
                Calling WishCat&apos;s sweetest little courier pigeon
              </p>
            </div>
          ) : (
            <div className="w-full flex flex-col items-center">
              <div className="animate-pigeon-dispatch">
                <div className="animate-pigeon-bob">
                  <CarrierPigeonSVG
                    mode="carrying"
                    themeColor={themeColor}
                    envelopeBg={theme.paperBg}
                    className="w-64 h-48 sm:w-72 sm:h-52"
                  />
                </div>
              </div>
              <p className="mt-2 font-display text-xl sm:text-2xl text-[#3b2624]">
                Off flies your little pigeon!
              </p>
              <p className="text-sm text-[#7c635e] mt-1">
                Carrying your heartfelt letter for {displayReceiver}
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="relative z-10 w-full max-w-md flex flex-col items-center">
          <div className="animate-pigeon-arrive">
            <div className="animate-pigeon-bob">
              <CarrierPigeonSVG
                mode="carrying"
                themeColor={themeColor}
                envelopeBg={theme.paperBg}
                className="w-64 h-52 sm:w-80 sm:h-60"
              />
            </div>
          </div>

          <div className="mt-3 space-y-1">
            <span
              className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest"
              style={{
                backgroundColor: `${themeColor}1c`,
                color: themeColor,
              }}
            >
              ♥ Pigeon Air Mail ♥
            </span>
            <h2 className="font-display text-2xl sm:text-3xl text-[#3b2624]">
              A loving delivery for {displayReceiver}
            </h2>
            <p className="text-sm text-[#7c635e]">
              Gently landing your wax-sealed envelope right now...
            </p>
          </div>
        </div>
      )}

      {/* Discreet Skip Control */}
      <button
        type="button"
        onClick={onComplete}
        className="absolute bottom-4 right-4 z-20 px-3.5 py-1.5 rounded-full bg-white/90 hover:bg-white text-xs font-semibold text-[#7c635e] border border-[#f1ddd6] shadow-sm transition-colors cursor-pointer"
      >
        Open now →
      </button>
    </div>
  );
}
