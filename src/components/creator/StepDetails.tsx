"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  CalendarHeart,
  Check,
  Clock,
  Heart,
  Lock,
  Music,
  Sparkles,
} from "lucide-react";
import { useBirthdays } from "@/context/BirthdayContext";
import { useCreator } from "@/context/CreatorContext";
import {
  EFFECT_OPTIONS,
  ENVELOPE_STYLE_LIST,
  OCCASIONS,
  OCCASION_MAP,
  SEAL_OPTIONS,
  THEME_COLORS,
  TONES,
} from "@/lib/cardTemplates";
import type { SoundVibe } from "@/types/card";
import WaxSeal from "@/components/pigeon/WaxSeal";

interface Props {
  onNext: () => void;
}

const SOUND_VIBES: { id: SoundVibe; label: string }[] = [
  { id: "chimes", label: "Warm Chimes" },
  { id: "musicbox", label: "Music Box" },
  { id: "party", label: "Party Fanfare" },
  { id: "silent", label: "Silent" },
];

export default function StepDetails({ onNext }: Props) {
  const {
    receiverName,
    setReceiverName,
    ageOrYears,
    setAgeOrYears,
    occasion,
    setOccasion,
    tone,
    setTone,
    senderName,
    setSenderName,
    themeColor,
    setThemeColor,
    envelopeStyle,
    setEnvelopeStyle,
    sealDesign,
    setSealDesign,
    effectPreset,
    setEffectPreset,
    showInteractiveWidget,
    setShowInteractiveWidget,
    eventDate,
    setEventDate,
    countdownLock,
    setCountdownLock,
    soundVibe,
    setSoundVibe,
    saveToCalendar,
    setSaveToCalendar,
  } = useCreator();

  const { googleStatus } = useBirthdays();
  const [errors, setErrors] = useState<Record<string, string>>({});

  const occasionMeta = OCCASION_MAP[occasion];
  const activeToneHint =
    TONES.find((t) => t.value === tone)?.hint ?? "Personal & memorable";

  const validate = () => {
    const e: Record<string, string> = {};
    if (!receiverName.trim()) {
      e.receiverName = "Please enter who this card is for";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (validate()) onNext();
  };

  return (
    <div className="space-y-6">
      <div>
        <span
          className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em]"
          style={{ color: themeColor }}
        >
          <Heart className="w-3 h-3 fill-current" />
          Step 1 of 4
        </span>
        <h2 className="font-display text-2xl sm:text-3xl text-[#3b2624] mt-1">
          Who Are We Celebrating?
        </h2>
        <p className="text-[#7c635e] text-sm mt-1">
          Choose someone special, pick a cozy paper &amp; wax seal, and set the mood for your letter.
        </p>
      </div>

      {/* Group 1: Recipient, Sender & Occasion */}
      <div className="rounded-3xl border border-[#f1ddd6] bg-[#fffaf6] p-4 sm:p-5 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
          <div className="sm:col-span-6">
            <label className="block text-sm font-bold text-[#3b2624] mb-1.5">
              Their Name <span style={{ color: themeColor }}>*</span>
            </label>
            <input
              type="text"
              value={receiverName}
              maxLength={80}
              onChange={(e) => {
                setReceiverName(e.target.value);
                if (errors.receiverName) setErrors({});
              }}
              placeholder="e.g. Alex"
              className={`w-full px-4 py-3 rounded-2xl border ${
                errors.receiverName
                  ? "border-rose-400 bg-rose-50/40"
                  : "border-[#f1ddd6] hover:border-[#e3c6bc]"
              } bg-white text-[#3b2624] placeholder:text-[#b49b95] transition-colors`}
            />
            {errors.receiverName && (
              <p className="text-rose-500 text-xs mt-1.5 font-semibold">
                {errors.receiverName}
              </p>
            )}
          </div>

          <div className="sm:col-span-3">
            <label className="block text-sm font-bold text-[#3b2624] mb-1.5">
              {occasionMeta.ageLabel}{" "}
              <span className="text-[#aa8f89] font-normal text-xs">opt</span>
            </label>
            <input
              type="number"
              value={ageOrYears}
              onChange={(e) =>
                setAgeOrYears(
                  e.target.value === "" ? "" : Math.max(1, Number(e.target.value))
                )
              }
              placeholder={occasionMeta.agePlaceholder}
              min={1}
              max={150}
              className="w-full px-4 py-3 rounded-2xl border border-[#f1ddd6] hover:border-[#e3c6bc] bg-white text-[#3b2624] placeholder:text-[#b49b95] transition-colors"
            />
          </div>

          <div className="sm:col-span-3">
            <label className="block text-sm font-bold text-[#3b2624] mb-1.5">
              From With Love{" "}
              <span className="text-[#aa8f89] font-normal text-xs">opt</span>
            </label>
            <input
              type="text"
              value={senderName}
              maxLength={80}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="Your Name"
              className="w-full px-4 py-3 rounded-2xl border border-[#f1ddd6] hover:border-[#e3c6bc] bg-white text-[#3b2624] placeholder:text-[#b49b95] transition-colors"
            />
          </div>
        </div>

        {/* Occasion Cards */}
        <div>
          <label className="block text-sm font-bold text-[#3b2624] mb-2.5">
            What&apos;s the Occasion?
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {OCCASIONS.map((o) => {
              const active = occasion === o.value;
              return (
                <button
                  key={o.value}
                  type="button"
                  onClick={() => setOccasion(o.value)}
                  className={`relative overflow-hidden rounded-2xl border-2 text-left transition-all group cursor-pointer bg-white ${
                    active
                      ? "shadow-md scale-[1.02]"
                      : "border-[#f1ddd6] hover:border-[#e3c6bc]"
                  }`}
                  style={
                    active
                      ? {
                          borderColor: themeColor,
                          boxShadow: `0 10px 24px ${themeColor}26`,
                        }
                      : {}
                  }
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={o.image}
                    alt={o.label}
                    className="w-full h-24 sm:h-28 object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3b2624]/70 via-[#3b2624]/10 to-transparent" />
                  {active && (
                    <span
                      className="absolute top-2 right-2 w-6 h-6 rounded-full text-white flex items-center justify-center shadow-sm"
                      style={{ backgroundColor: themeColor }}
                    >
                      <Check className="w-3.5 h-3.5" strokeWidth={3} />
                    </span>
                  )}
                  <div className="absolute bottom-2 inset-x-2 text-white">
                    <span className="inline-block px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-xs text-xs font-extrabold leading-tight">
                      {o.label}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Group 2: Special Date & Time-Capsule */}
      <div className="rounded-3xl border border-[#f1ddd6] bg-[#fffaf6] p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-[#3b2624] flex items-center gap-2">
            <Clock className="w-4 h-4" style={{ color: themeColor }} />
            Special Day &amp; Time-Capsule Lock
          </h3>
          <span className="text-[11px] font-semibold text-[#9e7d77]">Optional</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
          <div>
            <label className="block text-xs font-bold text-[#7c635e] mb-1">
              Birthday or Special Date
            </label>
            <input
              type="date"
              value={eventDate.slice(0, 10)}
              onChange={(e) => setEventDate(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-2xl border border-[#f1ddd6] bg-white text-sm text-[#3b2624]"
            />
          </div>

          <div className="space-y-2.5 pt-1 sm:pt-4">
            <label
              className={`flex items-center gap-2.5 text-xs sm:text-sm font-semibold ${
                eventDate ? "text-[#3b2624] cursor-pointer" : "text-[#b49b95] cursor-not-allowed"
              }`}
            >
              <input
                type="checkbox"
                disabled={!eventDate}
                checked={countdownLock}
                onChange={(e) => setCountdownLock(e.target.checked)}
                className="rounded accent-[#EB6F82]"
              />
              <Lock className="w-3.5 h-3.5" style={{ color: eventDate ? themeColor : undefined }} />
              <span>Keep sealed until this special day</span>
            </label>

            {eventDate && (
              <label className="flex items-center gap-2.5 text-xs text-[#7c635e] font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={saveToCalendar}
                  onChange={(e) => setSaveToCalendar(e.target.checked)}
                  className="rounded accent-[#EB6F82]"
                />
                <CalendarHeart className="w-3.5 h-3.5 text-[#67A0E0]" />
                <span>
                  {googleStatus.connected
                    ? "Save yearly reminder to Google Calendar"
                    : "Remember this special day in WishCat"}
                </span>
              </label>
            )}
          </div>
        </div>
      </div>

      {/* Tone + Color Row */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 pt-1">
        <div className="sm:col-span-7">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-bold text-[#3b2624]">Letter Mood</label>
            <span className="text-xs text-[#9e7d77] font-medium">{activeToneHint}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {TONES.map((t) => (
              <button
                key={t.value}
                type="button"
                onClick={() => setTone(t.value)}
                className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  tone === t.value
                    ? "text-white shadow-sm"
                    : "bg-[#fbf0eb] text-[#5a3b37] hover:bg-[#f7e3db]"
                }`}
                style={tone === t.value ? { backgroundColor: themeColor } : {}}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="sm:col-span-5">
          <label className="block text-sm font-bold text-[#3b2624] mb-2">
            Color Palette
          </label>
          <div className="flex flex-wrap items-center gap-2.5">
            {THEME_COLORS.map((c) => (
              <button
                key={c.hex}
                type="button"
                onClick={() => setThemeColor(c.hex)}
                className={`w-9 h-9 rounded-full transition-all cursor-pointer flex items-center justify-center ${
                  themeColor.toUpperCase() === c.hex.toUpperCase()
                    ? "ring-2 ring-offset-2 ring-[#3b2624] scale-110"
                    : "hover:scale-110"
                }`}
                style={{ backgroundColor: c.hex }}
                aria-label={c.name}
                title={c.name}
              >
                {themeColor.toUpperCase() === c.hex.toUpperCase() && (
                  <Check className="w-4 h-4 text-white" strokeWidth={3} />
                )}
              </button>
            ))}
            <label
              className="relative w-9 h-9 rounded-full border border-[#edd4cb] bg-white flex items-center justify-center cursor-pointer hover:scale-105 transition-transform overflow-hidden"
              title="Pick any custom shade"
            >
              <input
                type="color"
                value={themeColor}
                onChange={(e) => setThemeColor(e.target.value)}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                aria-label="Custom theme color"
              />
              <span
                className="w-5 h-5 rounded-full border border-black/10"
                style={{ backgroundColor: themeColor }}
              />
            </label>
          </div>
        </div>
      </div>

      {/* Group 3: 3D Envelope, Wax Seal, Sound & Interactive Keepsake */}
      <div className="rounded-3xl border border-[#f1ddd6] bg-[#fffaf6] p-4 sm:p-5 space-y-5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#3b2624] flex items-center gap-2">
            <Sparkles className="w-4 h-4" style={{ color: themeColor }} />
            Stationery Paper, Wax Seal &amp; Magic
          </h3>
          <span className="text-[11px] font-semibold text-[#9e7d77]">
            Updates live in 3D →
          </span>
        </div>

        {/* Envelope Paper Style */}
        <div>
          <span className="block text-xs font-bold text-[#7c635e] mb-2">
            3D Envelope Paper
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {ENVELOPE_STYLE_LIST.map((env) => {
              const selected = envelopeStyle === env.id;
              return (
                <button
                  key={env.id}
                  type="button"
                  onClick={() => setEnvelopeStyle(env.id)}
                  className={`p-2.5 rounded-2xl border-2 text-left transition-all cursor-pointer bg-white ${
                    selected
                      ? "shadow-xs"
                      : "border-[#f1ddd6] hover:border-[#e3c6bc]"
                  }`}
                  style={selected ? { borderColor: themeColor } : {}}
                >
                  <div
                    className="h-8 rounded-xl border mb-2 relative overflow-hidden"
                    style={{
                      backgroundColor: env.paperBg,
                      borderColor: env.borderColor,
                    }}
                  >
                    {env.hasAirmailTrim && (
                      <div className="absolute inset-x-0 top-0 h-1.5 airmail-trim" />
                    )}
                    {env.isDark && (
                      <div
                        className="absolute inset-1 rounded-lg border"
                        style={{ borderColor: `${themeColor}77` }}
                      />
                    )}
                  </div>
                  <p className="text-xs font-bold text-[#3b2624] leading-tight">
                    {env.name}
                  </p>
                  <p className="text-[10px] text-[#9e7d77] truncate mt-0.5">
                    {env.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Wax Seal & Celebration Effect */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <span className="block text-xs font-bold text-[#7c635e] mb-2">
              Wax Seal Stamp
            </span>
            <div className="grid grid-cols-2 gap-2">
              {SEAL_OPTIONS.map((seal) => {
                const selected = sealDesign === seal.id;
                return (
                  <button
                    key={seal.id}
                    type="button"
                    onClick={() => setSealDesign(seal.id)}
                    className={`flex items-center gap-2 p-2 rounded-2xl border-2 bg-white text-left transition-all cursor-pointer ${
                      selected
                        ? "shadow-2xs"
                        : "border-[#f1ddd6] hover:border-[#e3c6bc]"
                    }`}
                    style={
                      selected
                        ? {
                            borderColor: themeColor,
                            backgroundColor: `${themeColor}0C`,
                          }
                        : {}
                    }
                  >
                    <WaxSeal design={seal.id} color={themeColor} size="sm" />
                    <span className="text-xs font-bold text-[#3b2624]">
                      {seal.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="block text-xs font-bold text-[#7c635e] mb-2">
              Opening Celebration Burst
            </span>
            <div className="grid grid-cols-2 gap-2">
              {EFFECT_OPTIONS.map((eff) => {
                const selected = effectPreset === eff.id;
                return (
                  <button
                    key={eff.id}
                    type="button"
                    onClick={() => setEffectPreset(eff.id)}
                    className={`p-2.5 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                      selected
                        ? "shadow-2xs"
                        : "bg-white/80 border-[#f1ddd6] hover:bg-white"
                    }`}
                    style={
                      selected
                        ? {
                            borderColor: themeColor,
                            backgroundColor: `${themeColor}0C`,
                          }
                        : {}
                    }
                  >
                    <p className="text-xs font-bold text-[#3b2624]">
                      {eff.label}
                    </p>
                    <p className="text-[10px] text-[#9e7d77] truncate mt-0.5">
                      {eff.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sound Vibe */}
        <div>
          <span className="flex items-center gap-1.5 text-xs font-bold text-[#7c635e] mb-2">
            <Music className="w-3.5 h-3.5" style={{ color: themeColor }} />
            Opening Sound Vibe
          </span>
          <div className="flex flex-wrap gap-2">
            {SOUND_VIBES.map((vibe) => (
              <button
                key={vibe.id}
                type="button"
                onClick={() => setSoundVibe(vibe.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border cursor-pointer transition-colors ${
                  soundVibe === vibe.id
                    ? "text-white border-transparent shadow-2xs"
                    : "bg-white text-[#5a3b37] border-[#f1ddd6] hover:bg-[#fff2ed]"
                }`}
                style={
                  soundVibe === vibe.id
                    ? { backgroundColor: themeColor }
                    : {}
                }
              >
                {vibe.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Widget Toggle */}
        <label className="flex items-center justify-between gap-3 pt-1 cursor-pointer select-none">
          <div>
            <p className="text-xs sm:text-sm font-bold text-[#3b2624]">
              {occasion === "birthday"
                ? "Interactive 3D Sprinkle Cake & Candles"
                : occasionMeta.widgetTitle}
            </p>
            <p className="text-xs text-[#7c635e]">
              Adds a sweet interactive keepsake inside their opened letter
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={showInteractiveWidget}
            onClick={() => setShowInteractiveWidget(!showInteractiveWidget)}
            className="relative w-12 h-7 rounded-full transition-colors cursor-pointer flex-shrink-0"
            style={{
              backgroundColor: showInteractiveWidget ? themeColor : "#e8d2ca",
            }}
          >
            <span
              className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                showInteractiveWidget ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </label>
      </div>

      {/* Continue Button */}
      <button
        type="button"
        onClick={handleNext}
        className="w-full py-3.5 px-6 rounded-2xl text-white font-bold text-base flex items-center justify-center gap-2 shadow-sm hover:opacity-95 transition-all btn-press cursor-pointer"
        style={{ backgroundColor: themeColor }}
      >
        <span>Continue to Write Your Letter</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}
