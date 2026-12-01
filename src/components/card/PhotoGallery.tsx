"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

interface PhotoGalleryProps {
  photos: string[];
  captions?: string[];
  themeColor: string;
}

/**
 * Polaroid-inspired interactive photo showcase with thumbnail strip and fullscreen lightbox.
 */
export default function PhotoGallery({
  photos,
  captions = [],
  themeColor,
}: PhotoGalleryProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const count = photos.length;
  const safeIdx = count > 0 ? activeIdx % count : 0;

  useEffect(() => {
    if (!lightboxOpen || count === 0) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowLeft")
        setActiveIdx((i) => (i - 1 + count) % count);
      if (e.key === "ArrowRight") setActiveIdx((i) => (i + 1) % count);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, count]);

  if (count === 0) return null;

  const activeCaption = captions[safeIdx]?.trim();

  return (
    <>
      <div className="space-y-4">
        {/* Tactile Polaroid Scrapbook Frame */}
        <div
          className={`relative rounded-2xl bg-white border border-[#f1ddd6] p-3 pb-5 sm:p-4 sm:pb-6 card-cuddle transition-transform duration-500 hover:rotate-0 ${
            safeIdx % 2 === 0 ? "-rotate-[0.6deg]" : "rotate-[0.6deg]"
          }`}
        >
          {/* Decorative Pastel Washi Tape Corners */}
          <div
            aria-hidden="true"
            className="no-print absolute -top-2.5 left-8 w-20 h-5 rounded-xs washi-tape -rotate-6 z-10 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="no-print absolute -top-2.5 right-8 w-20 h-5 rounded-xs washi-tape-mint rotate-6 z-10 pointer-events-none"
          />

          <div className="relative rounded-xl overflow-hidden bg-[#fdf3ed] group">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photos[safeIdx]}
              alt={activeCaption || `Memory photo ${safeIdx + 1}`}
              className="w-full h-64 sm:h-96 object-cover cursor-zoom-in transition-transform duration-500 group-hover:scale-[1.02]"
              onClick={() => setLightboxOpen(true)}
            />

            {/* Top-right expand pill */}
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Open photo fullscreen"
              className="no-print absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#fff9f5]/90 backdrop-blur-md text-[#3b2624] text-xs font-bold hover:bg-white transition-colors cursor-pointer shadow-xs"
            >
              <Expand className="w-3.5 h-3.5" />
              Closer Look
            </button>

            {/* Count indicator */}
            {count > 1 && (
              <div className="no-print absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#fff9f5]/90 backdrop-blur-md text-[#3b2624] text-xs font-bold shadow-xs">
                {safeIdx + 1} / {count}
              </div>
            )}

            {/* Prev / Next arrows */}
            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setActiveIdx((i) => (i - 1 + count) % count)}
                  aria-label="Previous photo"
                  className="no-print absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#fff9f5]/90 backdrop-blur-md text-[#3b2624] flex items-center justify-center hover:bg-white transition-colors cursor-pointer shadow-sm"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIdx((i) => (i + 1) % count)}
                  aria-label="Next photo"
                  className="no-print absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#fff9f5]/90 backdrop-blur-md text-[#3b2624] flex items-center justify-center hover:bg-white transition-colors cursor-pointer shadow-sm"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          {/* Caption bar */}
          {activeCaption && (
            <p className="font-handwriting text-2xl sm:text-[26px] text-[#4a302c] text-center pt-3.5 pb-0.5 px-2">
              {activeCaption}
            </p>
          )}
        </div>

        {/* Thumbnail Strip */}
        {count > 1 && (
          <div className="no-print flex items-center justify-center gap-2.5 overflow-x-auto py-1">
            {photos.map((src, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveIdx(i)}
                aria-label={`Select photo ${i + 1}`}
                className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden flex-shrink-0 border-2 bg-white p-0.5 transition-all cursor-pointer ${
                  i === safeIdx
                    ? "scale-105 shadow-md"
                    : "opacity-65 hover:opacity-100 border-transparent"
                }`}
                style={i === safeIdx ? { borderColor: themeColor } : {}}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={`Thumbnail ${i + 1}`}
                  className="w-full h-full object-cover rounded-xl"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#2d1c1b]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Photo lightbox"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {count > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIdx((i) => (i - 1 + count) % count);
                }}
                aria-label="Previous photo"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIdx((i) => (i + 1) % count);
                }}
                aria-label="Next photo"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <div
            className="max-w-4xl max-h-[85vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photos[safeIdx]}
              alt={activeCaption || `Photo ${safeIdx + 1}`}
              className="max-h-[75vh] max-w-full rounded-xl object-contain shadow-2xl"
            />
            {activeCaption && (
              <p className="font-handwriting text-2xl text-white/95 mt-4 text-center">
                {activeCaption}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
