"use client";

import React from "react";
import { PhotoGallery } from "@/components/card/PhotoGallery";

interface FrameProps {
  photoUrl?: string | null;
  photoUrls?: string[] | null;
  receiverName: string;
  occasion: string;
  children?: React.ReactNode;
}

export function FloralFrame({
  photoUrl,
  photoUrls,
  receiverName,
  children,
}: FrameProps) {
  return (
    <div className="relative bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 dark:from-rose-950/40 dark:to-neutral-900 rounded-2xl p-4 shadow-xl border-4 border-rose-200 dark:border-rose-800/80">
      {/* Decorative floral emojis in corners */}
      <span className="absolute top-2 left-2 text-rose-400 text-lg select-none">🌸</span>
      <span className="absolute top-2 right-2 text-pink-400 text-lg select-none">🌺</span>
      <span className="absolute bottom-2 left-2 text-pink-400 text-lg select-none">🌷</span>
      <span className="absolute bottom-2 right-2 text-rose-400 text-lg select-none">🌸</span>

      {/* Photo Area with Multi-Photo Gallery */}
      <div className="relative w-full aspect-square bg-rose-100/50 dark:bg-rose-950/20 rounded-xl overflow-hidden flex items-center justify-center border-2 border-rose-200 dark:border-rose-800/60">
        <PhotoGallery
          singlePhotoUrl={photoUrl}
          photoUrls={photoUrls}
          receiverName={receiverName}
        />
      </div>

      {/* Caption Area */}
      <div className="mt-3 text-center">
        <p className="text-sm font-semibold tracking-wide text-rose-900 dark:text-rose-200">
          {receiverName}
        </p>
        {children}
      </div>
    </div>
  );
}
