"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Sparkles, Maximize2, X, ChevronLeft, ChevronRight, Heart } from "lucide-react";

interface MemoryStoryGalleryProps {
  photoUrls?: string[] | null;
  receiverName: string;
}

export function MemoryStoryGallery({
  photoUrls,
  receiverName,
}: MemoryStoryGalleryProps) {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  // Normalize photos
  const validPhotos = (photoUrls || []).filter(Boolean);

  if (validPhotos.length === 0) {
    return null; // Don't show empty gallery block if no photos were added
  }

  const openLightbox = (index: number) => {
    setSelectedPhotoIndex(index);
  };

  const closeLightbox = () => {
    setSelectedPhotoIndex(null);
  };

  const nextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedPhotoIndex !== null) {
      setSelectedPhotoIndex((selectedPhotoIndex + 1) % validPhotos.length);
    }
  };

  const prevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedPhotoIndex !== null) {
      setSelectedPhotoIndex((selectedPhotoIndex - 1 + validPhotos.length) % validPhotos.length);
    }
  };

  return (
    <section className="w-full max-w-xl mx-auto my-12 px-4 select-none" aria-label="Photo memories">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 text-xs font-bold uppercase tracking-wider mb-2">
          <Heart className="w-3.5 h-3.5 fill-rose-500" />
          <span>Shared Moments</span>
        </div>
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white">
          Memories We Made ❤️
        </h3>
        <p className="text-xs text-stone-500 dark:text-stone-400 mt-1 max-w-sm mx-auto">
          Snapshots of joy, laughter, and days worth holding onto. Tap to view full size.
        </p>
      </div>

      {/* Masonry / Grid */}
      <div
        className={`grid gap-4 ${
          validPhotos.length === 1
            ? "grid-cols-1 max-w-sm mx-auto"
            : validPhotos.length === 2
            ? "grid-cols-2"
            : "grid-cols-2 sm:grid-cols-3"
        }`}
      >
        {validPhotos.map((photo, idx) => (
          <div
            key={photo}
            onClick={() => openLightbox(idx)}
            className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer bg-stone-100 dark:bg-stone-800 border-2 border-stone-200/80 dark:border-stone-800 shadow-md hover:shadow-xl hover:scale-[1.03] transition-all duration-300"
          >
            <Image
              src={photo}
              alt={`Memory ${idx + 1} with ${receiverName}`}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              unoptimized
            />
            {/* Subtle Gradient & Hover Indicator */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-3 text-white">
              <span className="text-[11px] font-bold">Memory #{idx + 1}</span>
              <Maximize2 className="w-4 h-4" />
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox / Modal */}
      {selectedPhotoIndex !== null && (
        <div
          onClick={closeLightbox}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-[fadeIn_0.2s_ease-out]"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-white/30 transition-colors z-10"
            aria-label="Close photo preview"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Previous */}
          {validPhotos.length > 1 && (
            <button
              type="button"
              onClick={prevPhoto}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-white/30 transition-colors z-10"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          {/* Main Photo */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full aspect-square sm:aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-white/20 bg-black"
          >
            <Image
              src={validPhotos[selectedPhotoIndex]}
              alt={`Memory with ${receiverName}`}
              fill
              className="object-contain"
              unoptimized
            />
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-bold">
              {selectedPhotoIndex + 1} / {validPhotos.length}
            </div>
          </div>

          {/* Next */}
          {validPhotos.length > 1 && (
            <button
              type="button"
              onClick={nextPhoto}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-white/30 transition-colors z-10"
              aria-label="Next photo"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}
        </div>
      )}
    </section>
  );
}
