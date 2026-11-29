"use client";

import React, { useState, useRef } from "react";
import { useCreator } from "@/context/CreatorContext";
import type { Occasion } from "@/context/CreatorContext";

const OCCASIONS: { value: Occasion; label: string; emoji: string }[] = [
  { value: "birthday", label: "Birthday", emoji: "🎂" },
  { value: "anniversary", label: "Anniversary", emoji: "💍" },
  { value: "love", label: "Love", emoji: "❤️" },
  { value: "general", label: "General", emoji: "🎉" },
];

const TONES = [
  { value: "warm", label: "Warm", emoji: "🤗" },
  { value: "funny", label: "Funny", emoji: "😂" },
  { value: "heartfelt", label: "Heartfelt", emoji: "💖" },
  { value: "formal", label: "Formal", emoji: "🤝" },
  { value: "playful", label: "Playful", emoji: "🎈" },
  { value: "inspirational", label: "Inspirational", emoji: "✨" },
];

const COLORS = [
  "#f97316", "#ef4444", "#ec4899", "#a855f7",
  "#6366f1", "#3b82f6", "#10b981", "#f59e0b",
];

interface Props {
  onNext: () => void;
}

export default function StepDetails({ onNext }: Props) {
  const {
    receiverName, setReceiverName,
    ageOrYears, setAgeOrYears,
    occasion, setOccasion,
    tone, setTone,
    senderName, setSenderName,
    themeColor, setThemeColor,
  } = useCreator();

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!receiverName.trim()) e.receiverName = "Name is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (validate()) onNext();
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-1">Who is this card for?</h2>
        <p className="text-gray-500 text-sm">Fill in the details to personalize your card.</p>
      </div>

      {/* Receiver Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Receiver&apos;s Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={receiverName}
          onChange={(e) => setReceiverName(e.target.value)}
          placeholder="e.g. Alex"
          className={`w-full px-4 py-3 rounded-xl border ${
            errors.receiverName ? "border-red-400" : "border-gray-200"
          } focus:outline-none focus:ring-2 focus:ring-orange-300 text-gray-800`}
        />
        {errors.receiverName && (
          <p className="text-red-500 text-xs mt-1">{errors.receiverName}</p>
        )}
      </div>

      {/* Age / Years */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Age / Years Together <span className="text-gray-400 font-normal">(optional)</span>
        </label>
        <input
          type="number"
          value={ageOrYears}
          onChange={(e) =>
            setAgeOrYears(e.target.value === "" ? "" : Number(e.target.value))
          }
          placeholder="e.g. 25"
          min={1}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-300 text-gray-800"
        />
      </div>

      {/* Sender Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Your Name <span className="text-gray-400 font-normal">(optional)</span>
        </label>
        <input
          type="text"
          value={senderName}
          onChange={(e) => setSenderName(e.target.value)}
          placeholder="e.g. Your Friends"
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-300 text-gray-800"
        />
      </div>

      {/* Occasion */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Occasion</label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {OCCASIONS.map((o) => (
            <button
              key={o.value}
              onClick={() => setOccasion(o.value)}
              className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all ${
                occasion === o.value
                  ? "border-orange-400 bg-orange-50"
                  : "border-gray-200 hover:border-orange-200"
              }`}
            >
              <span className="text-2xl">{o.emoji}</span>
              <span className="text-xs font-medium text-gray-700">{o.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tone */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Tone</label>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {TONES.map((t) => (
            <button
              key={t.value}
              onClick={() => setTone(t.value)}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl border-2 transition-all ${
                tone === t.value
                  ? "border-orange-400 bg-orange-50"
                  : "border-gray-200 hover:border-orange-200"
              }`}
            >
              <span className="text-xl">{t.emoji}</span>
              <span className="text-xs font-medium text-gray-700">{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Theme Color */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Theme Color</label>
        <div className="flex flex-wrap gap-2">
          {COLORS.map((c) => (
            <button
              key={c}
              onClick={() => setThemeColor(c)}
              className={`w-9 h-9 rounded-full border-4 transition-all ${
                themeColor === c ? "border-gray-800 scale-110" : "border-transparent"
              }`}
              style={{ background: c }}
              aria-label={`Color ${c}`}
            />
          ))}
          {/* Custom color */}
          <input
            type="color"
            value={themeColor}
            onChange={(e) => setThemeColor(e.target.value)}
            className="w-9 h-9 rounded-full border-2 border-gray-200 cursor-pointer"
            title="Custom color"
          />
        </div>
      </div>

      <button
        onClick={handleNext}
        className="w-full py-3 rounded-xl text-white font-semibold text-lg transition-all hover:opacity-90 active:scale-95"
        style={{ background: themeColor }}
      >
        Continue →
      </button>
    </div>
  );
}
