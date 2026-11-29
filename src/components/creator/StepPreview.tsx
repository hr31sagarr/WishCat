"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCreator } from "@/context/CreatorContext";

interface Props {
  onBack: () => void;
}

export default function StepPreview({ onBack }: Props) {
  const {
    receiverName, ageOrYears, message, occasion, tone,
    photos, senderName, themeColor,
    createdSharePath, setCreatedSharePath,
    isSubmitting, setIsSubmitting,
    submitError, setSubmitError,
  } = useCreator();

  const [copied, setCopied] = useState(false);

  const occasionEmoji: Record<string, string> = {
    birthday: "🎂", anniversary: "💍", love: "❤️", general: "🎉",
  };
  const emoji = occasionEmoji[occasion] ?? "🎉";

  const handleCreate = async () => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const body: Record<string, unknown> = {
        receiver_name: receiverName,
        message,
        occasion,
        tone,
        sender_name: senderName || undefined,
        theme_color: themeColor,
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

      const data = await res.json() as { success?: boolean; sharePath?: string; error?: string };

      if (!res.ok || !data.success) {
        setSubmitError(data.error ?? "Something went wrong. Please try again.");
        return;
      }

      setCreatedSharePath(data.sharePath ?? `/c/${Date.now()}`);
    } catch {
      setSubmitError("Network error. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const shareUrl = createdSharePath
    ? `${typeof window !== "undefined" ? window.location.origin : ""}${createdSharePath}`
    : null;

  const handleCopy = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-1">Preview Your Card</h2>
        <p className="text-gray-500 text-sm">Here&apos;s how your card will look.</p>
      </div>

      {/* Preview card */}
      <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-md">
        <div
          className="p-5 sm:p-6 text-white text-center"
          style={{ background: `linear-gradient(135deg, ${themeColor}, ${themeColor}cc)` }}
        >
          <div className="text-4xl sm:text-5xl mb-2">{emoji}</div>
          <h3 className="text-lg sm:text-2xl font-bold break-words">
            For {receiverName || "…"}
            {ageOrYears ? ` — ${ageOrYears}` : ""}
          </h3>
          {senderName && (
            <p className="text-xs opacity-75 mt-1">From {senderName}</p>
          )}
        </div>

        {photos.length > 0 && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photos[0]}
            alt="Preview"
            className="w-full h-40 sm:h-52 object-cover"
          />
        )}

        <div className="p-4 sm:p-5">
          <p className="text-gray-700 text-sm sm:text-base leading-relaxed whitespace-pre-wrap break-words line-clamp-6">
            {message}
          </p>
          {photos.length > 1 && (
            <p className="text-xs text-gray-400 mt-2">+{photos.length - 1} more photo{photos.length > 2 ? "s" : ""}</p>
          )}
        </div>
      </div>

      {/* Error */}
      {submitError && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-700">
          {submitError}
        </div>
      )}

      {/* Share link */}
      {shareUrl && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 space-y-3">
          <p className="text-sm font-semibold text-green-800">🎉 Card Created! Share this link:</p>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={shareUrl}
              readOnly
              className="flex-1 px-3 py-2 rounded-lg border border-green-200 bg-white text-sm text-gray-700 overflow-x-auto"
            />
            <button
              onClick={handleCopy}
              className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700 transition-colors"
            >
              {copied ? "✓ Copied!" : "Copy"}
            </button>
          </div>
          <a
            href={createdSharePath!}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-sm text-green-700 underline hover:text-green-900"
          >
            Open card →
          </a>
        </div>
      )}

      <div className="flex gap-3">
        {!createdSharePath && (
          <button
            onClick={onBack}
            className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
          >
            ← Back
          </button>
        )}
        {!createdSharePath ? (
          <button
            onClick={handleCreate}
            disabled={isSubmitting}
            className="flex-1 py-3 rounded-xl text-white font-semibold transition-all hover:opacity-90 active:scale-95 disabled:opacity-50"
            style={{ background: themeColor }}
          >
            {isSubmitting ? "Creating…" : "🚀 Create & Share!"}
          </button>
        ) : (
          <Link
            href="/"
            className="flex-1 py-3 rounded-xl text-white font-semibold text-center transition-all hover:opacity-90"
            style={{ background: themeColor }}
          >
            Create Another Card 🎉
          </Link>
        )}
      </div>
    </div>
  );
}
