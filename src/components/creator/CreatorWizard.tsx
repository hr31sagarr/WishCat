"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import {
  CalendarHeart,
  Eye,
  Heart,
  Sparkles,
  X,
} from "lucide-react";
import { useBirthdays } from "@/context/BirthdayContext";
import { CreatorProvider, useCreator } from "@/context/CreatorContext";
import { ENVELOPE_THEMES } from "@/lib/cardTemplates";
import type { Occasion } from "@/types/card";
import PlatformHeader from "@/components/layout/PlatformHeader";
import WishCatMascot from "@/components/mascot/WishCatMascot";
import { DynamicPigeon3D } from "@/components/three/ThreeScenes";
import CarrierPigeonSVG from "@/components/pigeon/CarrierPigeonSVG";
import LivePreviewPane from "./LivePreviewPane";
import StepDetails from "./StepDetails";
import StepPhotos from "./StepPhotos";
import StepPreview from "./StepPreview";
import StepWish from "./StepWish";

const STEPS = [
  { id: 0, label: "Style & Details", short: "Style & Who" },
  { id: 1, label: "Heartfelt Letter", short: "Letter" },
  { id: 2, label: "Polaroid Memories", short: "Memories" },
  { id: 3, label: "Seal & Send", short: "Send" },
];

function QueryParamPrefill() {
  const searchParams = useSearchParams();
  const { applyPrefill } = useCreator();
  const appliedRef = useRef(false);

  useEffect(() => {
    if (appliedRef.current) return;
    const name = searchParams.get("name");
    const occasion = searchParams.get("occasion") as Occasion | null;
    const age = searchParams.get("age");
    const date = searchParams.get("date");

    if (name || occasion || age || date) {
      appliedRef.current = true;
      applyPrefill({
        receiverName: name ?? undefined,
        occasion:
          occasion &&
          ["birthday", "anniversary", "love", "general"].includes(occasion)
            ? occasion
            : undefined,
        ageOrYears: age && !Number.isNaN(Number(age)) ? Number(age) : undefined,
        eventDate: date ?? undefined,
      });
    }
  }, [searchParams, applyPrefill]);

  return null;
}

function WizardInner() {
  const [step, setStep] = useState(0);
  const [mobilePreviewOpen, setMobilePreviewOpen] = useState(false);
  const {
    themeColor,
    envelopeStyle,
    receiverName,
    message,
    photos,
    savedDraft,
    restoreDraft,
    dismissDraft,
    reset,
  } = useCreator();
  const { todayEvents } = useBirthdays();

  const studioSectionRef = useRef<HTMLDivElement>(null);
  const envTheme = ENVELOPE_THEMES[envelopeStyle];

  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const canJumpTo = (targetStep: number) => {
    if (targetStep <= step) return true;
    if (targetStep === 1) return Boolean(receiverName.trim());
    if (targetStep >= 2)
      return Boolean(receiverName.trim() && message.trim());
    return false;
  };

  const handleReset = () => {
    reset();
    setStep(0);
  };

  return (
    <div className="min-h-screen bg-dots flex flex-col">
      <Suspense fallback={null}>
        <QueryParamPrefill />
      </Suspense>

      <PlatformHeader
        themeColor={themeColor}
        onResetStudio={handleReset}
        showReset={Boolean(receiverName || message || photos.length > 0)}
      />

      {/* Cozy Storybook 3D Hero Showcase */}
      <section className="relative overflow-hidden border-b border-[#f1ddd6]/80 bg-gradient-to-b from-[#fff0f3]/75 via-[#fff8f1]/80 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
          {/* Today's Urgent Birthday Alert Pill */}
          {todayEvents.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 rounded-3xl px-5 py-3.5 text-white flex flex-wrap items-center justify-between gap-3 shadow-md"
              style={{
                background: `linear-gradient(120deg, ${themeColor}, #F28496, #9B86D4)`,
              }}
            >
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold">
                <span className="text-lg">🎂</span>
                <span>
                  Today is{" "}
                  <strong>
                    {todayEvents.map((e) => e.name).join(" & ")}
                  </strong>
                  &apos;s special day! Wrap a warm hug in a 3D Pigeon Letter.
                </span>
              </div>
              <Link
                href="/countdowns"
                className="px-4 py-1.5 rounded-full bg-white text-[#3b2624] text-xs font-bold hover:scale-105 transition-transform shadow-xs"
              >
                Open Special Days →
              </Link>
            </motion.div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Hero Affectionate Copy */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6 space-y-4"
            >
              <span
                className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold tracking-wide border bg-white/90 shadow-2xs"
                style={{ borderColor: `${themeColor}38`, color: themeColor }}
              >
                <Heart className="w-3.5 h-3.5 fill-current" />
                Handcrafted 3D Love &amp; Wish Letters
              </span>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[52px] text-[#3b2624] tracking-tight leading-[1.08]">
                Send warm hugs &amp; wishes in{" "}
                <span style={{ color: themeColor }}>living 3D</span> by Carrier
                Pigeon
              </h1>

              <p className="text-sm sm:text-base text-[#7c635e] max-w-xl leading-relaxed">
                Fold your favorite memories, handwritten words, and 3D birthday
                candles inside a wax-sealed envelope — flown across the clouds
                with purrs, chimes, and lots of love.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    studioSectionRef.current?.scrollIntoView({
                      behavior: "smooth",
                    })
                  }
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-white text-sm font-bold shadow-md hover:opacity-95 hover:scale-[1.01] transition-all btn-press cursor-pointer"
                  style={{ backgroundColor: themeColor }}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Craft a Loving Card</span>
                </button>

                <Link
                  href="/countdowns"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white border border-[#f1ddd6] text-[#3b2624] text-sm font-bold hover:bg-[#fff2ed] transition-colors shadow-2xs"
                >
                  <CalendarHeart className="w-4 h-4" style={{ color: themeColor }} />
                  <span>Special Days &amp; Reminders</span>
                </Link>
              </div>
            </motion.div>

            {/* Interactive 3D WebGL Carrier Pigeon Diorama + Pettable WishCat */}
            <div className="lg:col-span-6">
              <div className="relative rounded-[32px] border border-[#f1ddd6] bg-gradient-to-b from-[#EAF4FD]/95 via-[#FFF7FA]/80 to-[#FFF3EA]/95 card-cuddle overflow-hidden">
                <DynamicPigeon3D
                  mode="hero"
                  themeColor={themeColor}
                  envelopeBg={envTheme.paperBg}
                  className="w-full h-[285px] sm:h-[335px]"
                  fallback={
                    <div className="h-[285px] sm:h-[335px] flex flex-col items-center justify-center p-6">
                      <div className="animate-pigeon-bob">
                        <CarrierPigeonSVG
                          mode="carrying"
                          themeColor={themeColor}
                          envelopeBg={envTheme.paperBg}
                          className="w-64 h-48"
                        />
                      </div>
                    </div>
                  }
                />

                {/* Cute interactive WishCat buddy tucked in the corner */}
                <div className="absolute bottom-2 right-3 z-20">
                  <WishCatMascot
                    mood="happy"
                    themeColor={themeColor}
                    size="sm"
                    caption="Pet me for luck!"
                  />
                </div>

                <span className="hidden sm:inline-block absolute bottom-3 left-4 px-3.5 py-1 rounded-full bg-white/90 backdrop-blur-xs border border-[#f1ddd6] text-[11px] font-semibold text-[#7c635e] pointer-events-none">
                  Spin the little pigeon in 3D • Updates live with your colors
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Studio Workspace */}
      <main
        ref={studioSectionRef}
        className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6"
      >
        {/* Stepper Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 bg-white/95 border border-[#f1ddd6] rounded-full p-1.5 shadow-2xs overflow-x-auto max-w-full">
            {STEPS.map((s) => {
              const active = step === s.id;
              const completed = s.id < step;
              const accessible = canJumpTo(s.id);
              return (
                <button
                  key={s.id}
                  type="button"
                  disabled={!accessible}
                  onClick={() => accessible && setStep(s.id)}
                  className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                    active
                      ? "text-white shadow-xs"
                      : completed
                        ? "text-[#3b2624] hover:bg-[#fff2ed]"
                        : "text-[#aa8f89]"
                  } ${accessible ? "cursor-pointer" : "cursor-not-allowed opacity-60"}`}
                  style={active ? { backgroundColor: themeColor } : {}}
                >
                  <span
                    className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
                      active
                        ? "bg-white/25 text-white"
                        : completed
                          ? "bg-[#fce4e8] text-[#3b2624]"
                          : "bg-[#f8ece7] text-[#aa8f89]"
                    }`}
                  >
                    {completed ? "✓" : s.id + 1}
                  </span>
                  <span>{s.short}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setMobilePreviewOpen(true)}
            className="lg:hidden inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#f1ddd6] text-xs font-bold cursor-pointer shadow-2xs"
            style={{ color: themeColor }}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>3D Live Keepsake</span>
          </button>
        </div>

        {/* Optional Draft Restore Prompt */}
        {savedDraft && (
          <div className="rounded-3xl border border-[#f1ddd6] bg-white/95 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
            <p className="text-xs sm:text-sm text-[#5a3b37] font-medium">
              We saved your unfinished love note
              {savedDraft.receiverName ? ` for ${savedDraft.receiverName}` : ""}!
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={restoreDraft}
                className="px-4 py-1.5 rounded-full text-xs font-bold text-white cursor-pointer hover:opacity-95"
                style={{ backgroundColor: themeColor }}
              >
                Pick Up Where You Left Off
              </button>
              <button
                type="button"
                onClick={dismissDraft}
                className="px-3 py-1.5 rounded-full text-xs font-semibold text-[#7c635e] hover:bg-[#fff2ed] cursor-pointer"
              >
                Start Fresh
              </button>
            </div>
          </div>
        )}

        {/* 12-Column Responsive Split Studio */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: Step Workspace */}
          <div className="lg:col-span-7 bg-white/95 rounded-[30px] card-cuddle border border-[#f1ddd6] p-5 sm:p-8 lg:p-9">
            <div key={step} className="step-enter">
              {step === 0 && <StepDetails onNext={next} />}
              {step === 1 && <StepWish onNext={next} onBack={back} />}
              {step === 2 && <StepPhotos onNext={next} onBack={back} />}
              {step === 3 && (
                <StepPreview onBack={back} onRestart={() => setStep(0)} />
              )}
            </div>
          </div>

          {/* Right: Sticky Live 3D Envelope & Card Stage (Desktop) */}
          <aside className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24">
            <LivePreviewPane />
          </aside>
        </div>
      </main>

      <footer className="py-6 text-center text-xs text-[#9e7d77]">
        WishCat • Crafted with love, warm chimes &amp; little carrier pigeons
      </footer>

      {/* Mobile Live Preview Drawer */}
      {mobilePreviewOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-[#3b2624]/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setMobilePreviewOpen(false)}
        >
          <div
            className="w-full sm:max-w-lg max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#fff9f5] p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3 px-1">
              <span className="font-display text-lg text-[#3b2624]">
                Your Little Keepsake
              </span>
              <button
                type="button"
                onClick={() => setMobilePreviewOpen(false)}
                aria-label="Close preview"
                className="w-9 h-9 rounded-full bg-white border border-[#f1ddd6] flex items-center justify-center text-[#3b2624] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <LivePreviewPane />
          </div>
        </div>
      )}
    </div>
  );
}

export default function CreatorWizard() {
  return (
    <CreatorProvider>
      <WizardInner />
    </CreatorProvider>
  );
}
