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

export function PolaroidFrame({
  photoUrl,
  photoUrls,
  receiverName,
  children,
}: FrameProps) {
  return (
    <div className="relative bg-white text-stone-900 rounded-md p-3 pb-6 shadow-xl border border-stone-200 transform transition-all rotate-[-1deg] hover:rotate-0">
      {/* Washi tape visual accent at top */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-amber-100/90 border-l border-r border-amber-300 shadow-sm rotate-[2deg] z-10 opacity-90" />

      {/* Photo Area with Multi-Photo Gallery */}
      <div className="relative w-full aspect-square bg-stone-100 rounded overflow-hidden flex items-center justify-center border border-stone-200/80">
        <PhotoGallery
          singlePhotoUrl={photoUrl}
          photoUrls={photoUrls}
          receiverName={receiverName}
        />
      </div>

      {/* Caption Area */}
      <div className="mt-3 text-center">
        <p className="text-sm font-semibold tracking-wide text-stone-800 font-serif">
          {receiverName}
        </p>
        {children}
      </div>
    </div>
  );
}
