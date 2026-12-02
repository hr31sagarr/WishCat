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

export function NeonGlowFrame({
  photoUrl,
  photoUrls,
  receiverName,
  children,
}: FrameProps) {
  return (
    <div className="relative bg-slate-950 text-white rounded-2xl p-4 shadow-[0_0_25px_rgba(236,72,153,0.35)] border-2 border-fuchsia-500/80 transform transition-all">
      {/* Corner neon accents */}
      <div className="absolute -top-1 -left-1 w-3 h-3 bg-cyan-400 rounded-full shadow-[0_0_8px_#22d3ee]" />
      <div className="absolute -top-1 -right-1 w-3 h-3 bg-fuchsia-400 rounded-full shadow-[0_0_8px_#e879f9]" />
      <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-pink-400 rounded-full shadow-[0_0_8px_#f472b6]" />
      <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full shadow-[0_0_8px_#22d3ee]" />

      {/* Photo Area with Multi-Photo Gallery */}
      <div className="relative w-full aspect-square bg-slate-900 rounded-xl overflow-hidden flex items-center justify-center border border-fuchsia-500/40">
        <PhotoGallery
          singlePhotoUrl={photoUrl}
          photoUrls={photoUrls}
          receiverName={receiverName}
        />
      </div>

      {/* Caption Area */}
      <div className="mt-3 text-center">
        <p className="text-sm font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-cyan-300">
          {receiverName}
        </p>
        {children}
      </div>
    </div>
  );
}
