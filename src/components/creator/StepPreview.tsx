"use client";

import React, { useState } from "react";
import { useCreator } from "@/context/CreatorContext";
import { AnimatedCard } from "@/components/card/AnimatedCard";
import { ShareModal } from "@/components/share/ShareModal";
import { Button } from "@/components/ui/Button";
import { ArrowLeft, Send, Sparkles } from "lucide-react";

export function StepPreview() {
  const {
    occasion,
    receiverName,
    relation,
    ageOrYears,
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
        <h2 className="text-2xl sm:text-3xl font-black text-stone-900 dark:text-white tracking-tight">
          Preview Your WishCat!
        </h2>
        <p className="text-sm text-stone-500 dark:text-stone-400 mt-1">
          Tap candles to test blowing them out, switch photos, and play music!
        </p>
      </div>

      {errorMessage && (
        <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-sm font-medium text-center">
          {errorMessage}
        </div>
      )}

      {/* Live Animated Card Display with Cake & Audio */}
      <div className="pt-2">
        <AnimatedCard card={cardData} initiallyOpen={true} interactive={true} />
      </div>

      {/* Action Buttons */}
      <div className="space-y-3 pt-2">
        <Button
          fullWidth
          size="lg"
          onClick={handlePublish}
          isLoading={isSubmitting}
          leftIcon={<Sparkles className="w-5 h-5" />}
          rightIcon={<Send className="w-5 h-5" />}
        >
          {createdCardId ? "View Share Options" : "Publish & Get Share Link!"}
        </Button>

        <Button
          variant="ghost"
          fullWidth
          size="md"
          onClick={prevStep}
          disabled={isSubmitting}
          leftIcon={<ArrowLeft className="w-4 h-4" />}
        >
          Back to Edit
        </Button>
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
