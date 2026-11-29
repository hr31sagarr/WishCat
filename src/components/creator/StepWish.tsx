"use client";

import React from "react";
import { useCreator } from "@/context/CreatorContext";

interface Props {
  onNext: () => void;
  onBack: () => void;
}

export default function StepWish({ onNext, onBack }: Props) {
  const { message, setMessage, receiverName, occasion, tone, themeColor } = useCreator();

  const placeholders: Record<string, string> = {
    birthday: `Write a heartfelt birthday message for ${receiverName || "them"}...`,
    anniversary: `Share what this anniversary means to you...`,
    love: `Express your love in your own words...`,
    general: `Write your special message here...`,
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-1">Write your message</h2>
        <p className="text-gray-500 text-sm">
          No limits — write as much or as little as you want.
        </p>
      </div>

      <div>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={placeholders[occasion] ?? "Write your message here..."}
          rows={8}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-300 text-gray-800 resize-y leading-relaxed"
        />
        <p className="text-xs text-gray-400 mt-1 text-right">
          {message.length} characters
        </p>
      </div>

      {/* Tone hint */}
      {tone && (
        <div className="bg-orange-50 border border-orange-100 rounded-xl p-3 text-sm text-orange-700">
          <span className="font-medium">Tone:</span> {tone} — keep this vibe in your message!
        </div>
      )}

      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
        >
          ← Back
        </button>
        <button
          onClick={onNext}
          disabled={!message.trim()}
          className="flex-1 py-3 rounded-xl text-white font-semibold transition-all hover:opacity-90 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
          style={{ background: themeColor }}
        >
          Continue →
        </button>
      </div>
    </div>
  );
}
