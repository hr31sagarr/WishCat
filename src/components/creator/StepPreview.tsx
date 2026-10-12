"use client";

import React, { useState } from "react";
import { useCreator } from "@/context/CreatorContext";
import { AnimatedCard } from "@/components/card/AnimatedCard";
import { ShareModal } from "@/components/share/ShareModal";
import { ArrowLeft, Send, Sparkles, Eye } from "lucide-react";

export function StepPreview() {
  const {
    occasion,
    receiverName,
    relation,
    ageOrYears,
    birthdayDate,
    message,
    tone,
    catId,
    frameId,
    photoBase64,
    photoBase64List,
    prevStep,
    publishCard,
    isSubmitting,
    createdCardId,
    errorMessage,
  } = useCreator();

  const [showShareModal, setShowShareModal] = useState(false);

  const handlePublish = async () => {
    const cardId = await publishCard();
    if (cardId) {
      setShowShareModal(true);
    }
  };

  const cardData = {
    occasion,
    receiver_name: receiverName,
    relation,
    age_or_years: ageOrYears,
    birthday_date: birthdayDate,
    message,
    tone,
    cat_id: catId,
    frame_id: frameId,
    photo_path: photoBase64List[0] || photoBase64 || null,
    photo_paths: photoBase64List,
  };

  return (
    <div className="space-y-6 animate-[fadeIn_0.25s_ease-out]">
      {/* Step heading */}
      <div className="text-center pb-2">
        <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-500/15 border border-amber-200 dark:border-amber-500/30 flex items-center justify-center mx-auto mb-3">
          <Eye className="w-6 h-6 text-amber-500 dark:text-amber-400" />
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
          Preview <span className="loving-gradient-text">Recipient Experience</span>
        </h2>
        <p className="text-sm text-[var(--text-muted)] mt-1">
          Interact with the live card, test candle extinguishing, and preview the storytelling layout.
        </p>
      </div>

      {/* Error */}
      {errorMessage && (
        <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 text-rose-700 dark:text-rose-300 text-sm font-medium text-center">
          {errorMessage}
        </div>
      )}

      {/* Live card preview */}
      <div className="pt-1">
        <AnimatedCard card={cardData} initiallyOpen={true} interactive={true} />
      </div>

      {/* Action Buttons */}
      <div className="space-y-3 pt-2">
        <button
          type="button"
          onClick={handlePublish}
          disabled={isSubmitting}
          className="btn-primary w-full text-base py-4 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
        >
          <Sparkles className="w-5 h-5 text-amber-200 shrink-0" />
          <span>
            {isSubmitting
              ? "Publishing Magic…"
              : createdCardId
              ? "View Share Options"
              : "Publish & Get Private Link"}
          </span>
          <Send className="w-4 h-4 shrink-0" />
        </button>

        <button
          type="button"
          onClick={prevStep}
          disabled={isSubmitting}
          className="btn-secondary w-full py-3 disabled:opacity-50"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Edit Style</span>
        </button>
      </div>

      {/* Share Modal */}
      {createdCardId && (
        <ShareModal
          cardId={createdCardId}
          receiverName={receiverName}
          occasion={occasion}
          isOpen={showShareModal}
          onClose={() => setShowShareModal(false)}
        />
      )}
    </div>
  );
}
