"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PhotoGalleryProps {
  photoUrls?: string[] | null;
  singlePhotoUrl?: string | null;
  receiverName: string;
  className?: string;
}

export function PhotoGallery({
  photoUrls,
  singlePhotoUrl,
  receiverName,
  className = "",
}: PhotoGalleryProps) {
  // Combine into normalized array
  const allPhotos: string[] = [];
  if (photoUrls && photoUrls.length > 0) {
    allPhotos.push(...photoUrls);
  } else if (singlePhotoUrl) {
    allPhotos.push(singlePhotoUrl);
  }

  const [currentIndex, setCurrentIndex] = useState(0);

  if (allPhotos.length === 0) {
    return (
      <div className={`relative w-full aspect-square flex flex-col items-center justify-center text-stone-400 p-4 text-center ${className}`}>
        <span className="text-4xl mb-1">🐾</span>
        <span className="text-xs font-semibold">Framed with Purrs</span>
      </div>
    );
  }

  if (allPhotos.length === 1) {
    return (
      <div className={`relative w-full aspect-square overflow-hidden ${className}`}>
        <Image
          src={allPhotos[0]}
          alt={receiverName}
          fill
          className="object-cover"
          unoptimized
        />
      </div>
    );
  }

  const prevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : allPhotos.length - 1));
  };

  const nextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev < allPhotos.length - 1 ? prev + 1 : 0));
  };

  return (
    <div
      onClick={nextPhoto}
      className={`relative w-full aspect-square overflow-hidden group cursor-pointer select-none ${className}`}
      title="Tap to see next photo"
    >
      <Image
        src={allPhotos[currentIndex]}
        alt={`${receiverName} ${currentIndex + 1}`}
        fill
        className="object-cover transition-opacity duration-300"
        unoptimized
      />

      {/* Navigation Arrows */}
      <button
        type="button"
        onClick={prevPhoto}
        aria-label="Previous photo"
        className="absolute left-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/50 text-white flex items-center justify-center opacity-80 group-hover:opacity-100 hover:scale-110 active:scale-95 transition-all shadow-md z-10"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={nextPhoto}
        aria-label="Next photo"
        className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/50 text-white flex items-center justify-center opacity-80 group-hover:opacity-100 hover:scale-110 active:scale-95 transition-all shadow-md z-10"
      >
        <ChevronRight className="w-4 h-4" />
      </button>

      {/* Pagination Dots & Count Badge */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-black/50 px-2 py-0.5 rounded-full z-10">
        {allPhotos.map((_, idx) => (
          <span
            key={idx}
            className={`w-1.5 h-1.5 rounded-full transition-all ${
              idx === currentIndex ? "w-3 bg-white" : "bg-white/50"
            }`}
          />
        ))}
      </div>

      {/* Multi-photo badge */}
      <span className="absolute top-2 right-2 text-[10px] font-bold bg-black/60 text-white px-2 py-0.5 rounded-full backdrop-blur-xs">
        {currentIndex + 1} / {allPhotos.length}
      </span>
    </div>
  );
}
