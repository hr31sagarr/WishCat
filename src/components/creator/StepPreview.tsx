"use client";

import React, { useState } from "react";
import { useCreator } from "@/context/CreatorContext";
import { AnimatedCard } from "@/components/card/AnimatedCard";
import { ShareModal } from "@/components/share/ShareModal";
import { ArrowLeft, Send, Sparkles } from "lucide-react";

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
      <div className="text-center">
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
          Preview <span className="loving-gradient-text">Recipient Experience</span>
        </h2>
        <p className="text-xs sm:text-sm text-pink-200/70 mt-1">
          Interact with the live card, test candle extinguishing, and preview the storytelling layout.
        </p>
      </div>

      {errorMessage && (
        <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs sm:text-sm font-medium text-center">
          {errorMessage}
        </div>
      )}

      {/* Live Animated Card Display with Cake & Audio */}
      <div className="pt-2">
        <AnimatedCard card={cardData} initiallyOpen={true} interactive={true} />
      </div>

      {/* Action Buttons */}
      <div className="space-y-3 pt-4">
        <button
          type="button"
          onClick={handlePublish}
          disabled={isSubmitting}
          className="w-full flex items-center justify-center gap-2.5 py-4 px-6 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 text-white font-bold text-base shadow-xl shadow-rose-500/25 hover:shadow-pink-500/40 hover:scale-[1.01] active:scale-98 transition-all cursor-pointer disabled:opacity-50"
        >
          <Sparkles className="w-5 h-5 text-amber-200" />
          <span>{isSubmitting ? "Publishing Magic..." : createdCardId ? "View Share Options" : "Publish & Get Private Link"}</span>
          <Send className="w-4 h-4 text-white ml-1" />
        </button>

        <button
          type="button"
          onClick={prevStep}
          disabled={isSubmitting}
          className="w-full py-3 px-4 rounded-xl text-pink-200/70 hover:text-pink-100 text-xs font-medium transition-colors flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Edit Style</span>
        </button>
      </div>

      {/* Share Modal Dialog */}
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
