"use client";

import type { CardRecord } from "@/lib/supabase/server";
import React, { useState } from "react";
import Link from "next/link";

interface Props {
  card: CardRecord;
}

const occasionEmoji: Record<string, string> = {
  birthday: "🎂",
  anniversary: "💍",
  love: "❤️",
  general: "🎉",
};

const occasionLabel: Record<string, string> = {
  birthday: "Birthday",
  anniversary: "Anniversary",
  love: "Love",
  general: "Celebration",
};

export default function CardView({ card }: Props) {
  const [photoIdx, setPhotoIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const shareUrl = typeof window !== "undefined" ? window.location.href : "";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  const emoji = occasionEmoji[card.occasion] ?? "🎉";
  const label = occasionLabel[card.occasion] ?? "Celebration";
  const color = card.theme_color ?? "#f97316";

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-8"
      style={{
        background: `linear-gradient(135deg, ${color}22 0%, ${color}11 100%)`,
      }}
    >
      {/* Card */}
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div
          className="p-6 sm:p-8 text-white text-center"
          style={{ background: `linear-gradient(135deg, ${color}, ${color}cc)` }}
        >
          <div className="text-5xl sm:text-7xl mb-3">{emoji}</div>
          <p className="text-sm font-medium opacity-80 uppercase tracking-widest mb-1">
            {label}
          </p>
          <h1 className="text-2xl sm:text-4xl font-bold break-words">
            For {card.receiver_name}
            {card.age_or_years ? ` — ${card.age_or_years}` : ""}
          </h1>
          {card.sender_name && (
            <p className="mt-2 text-sm opacity-80">From {card.sender_name}</p>
          )}
        </div>

        {/* Photos */}
        {card.photo_urls && card.photo_urls.length > 0 && (
          <div className="relative bg-gray-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={card.photo_urls[photoIdx]}
              alt={`Photo ${photoIdx + 1}`}
              className="w-full h-56 sm:h-72 object-cover"
            />
            {card.photo_urls.length > 1 && (
              <div className="absolute inset-x-0 bottom-0 flex justify-center gap-1.5 p-2">
                {card.photo_urls.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setPhotoIdx(i)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      i === photoIdx ? "bg-white scale-125" : "bg-white/60"
                    }`}
                    aria-label={`Photo ${i + 1}`}
                  />
                ))}
              </div>
            )}
            {card.photo_urls.length > 1 && (
              <>
                <button
                  onClick={() =>
                    setPhotoIdx((p) => (p - 1 + card.photo_urls.length) % card.photo_urls.length)
                  }
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/30 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/50 transition-colors"
                >
                  ‹
                </button>
                <button
                  onClick={() =>
                    setPhotoIdx((p) => (p + 1) % card.photo_urls.length)
                  }
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/30 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/50 transition-colors"
                >
                  ›
                </button>
              </>
            )}
          </div>
        )}

        {/* Message */}
        <div className="p-6 sm:p-8">
          <p className="text-gray-700 text-base sm:text-lg leading-relaxed whitespace-pre-wrap break-words">
            {card.message}
          </p>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-100 p-4 sm:p-6 flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleCopy}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors text-sm"
          >
            {copied ? "✓ Copied!" : "📋 Copy Link"}
          </button>
          <Link
            href="/"
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 text-white rounded-xl font-medium transition-colors text-sm"
            style={{ background: color }}
          >
            🎉 Create Your Own Card
          </Link>
        </div>
      </div>

      <p className="mt-6 text-xs text-gray-400">Made with ❤️ by WishCat</p>
    </div>
  );
}
