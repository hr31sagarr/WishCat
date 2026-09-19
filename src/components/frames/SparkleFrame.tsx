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

export function SparkleFrame({
  photoUrl,
  photoUrls,
  receiverName,
  children,
}: FrameProps) {
  return (
    <div className="relative bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 dark:from-stone-900 dark:to-stone-800 rounded-2xl p-4 shadow-xl border-4 border-amber-300 dark:border-amber-500/80">
      {/* Decorative stars in corners */}
      <span className="absolute top-2 left-2 text-amber-500 text-lg select-none">✨</span>
      <span className="absolute top-2 right-2 text-amber-500 text-lg select-none">⭐</span>
      <span className="absolute bottom-2 left-2 text-amber-500 text-lg select-none">🌟</span>
      <span className="absolute bottom-2 right-2 text-amber-500 text-lg select-none">✨</span>

      {/* Photo Area with Multi-Photo Gallery */}
      <div className="relative w-full aspect-square bg-amber-100/60 dark:bg-stone-900 rounded-xl overflow-hidden flex items-center justify-center border-2 border-dashed border-amber-300 dark:border-amber-500/50">
        <PhotoGallery
          singlePhotoUrl={photoUrl}
          photoUrls={photoUrls}
          receiverName={receiverName}
        />
      </div>

      {/* Caption Area */}
      <div className="mt-3 text-center">
        <p className="text-sm font-bold tracking-wide text-amber-900 dark:text-amber-200">
          {receiverName}
        </p>
        {children}
      </div>
    </div>
  );
}
