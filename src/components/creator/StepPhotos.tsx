"use client";

import React, { useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  ImagePlus,
  Loader2,
  Trash2,
} from "lucide-react";
import { useCreator } from "@/context/CreatorContext";
import { compressCardPhoto, formatBytes } from "@/lib/imageProcessor";
import WishCatMascot from "@/components/mascot/WishCatMascot";

interface Props {
  onNext: () => void;
  onBack: () => void;
}

export default function StepPhotos({ onNext, onBack }: Props) {
  const {
    photos,
    photoCaptions,
    addPhotos,
    removePhoto,
    movePhoto,
    setPhotoCaption,
    themeColor,
  } = useCreator();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;

    setUploadError(null);
    setUploadNotice(null);

    const remainingSlots = Math.max(0, 10 - photos.length);
    if (remainingSlots === 0) {
      setUploadError("You already attached the maximum of 10 photos.");
      return;
    }

    const selected = Array.from(files).slice(0, remainingSlots);
    setProcessing(true);

    try {
      let totalOriginal = 0;
      let totalCompressed = 0;
      const compressedUrls: string[] = [];

      for (const file of selected) {
        const res = await compressCardPhoto(file);
        totalOriginal += res.originalBytes;
        totalCompressed += res.compressedBytes;
        compressedUrls.push(res.dataUrl);
      }

      addPhotos(compressedUrls);

      const saved = Math.max(0, totalOriginal - totalCompressed);
      if (saved > 50 * 1024) {
        setUploadNotice(
          `Added ${compressedUrls.length} photo${compressedUrls.length > 1 ? "s" : ""} (optimized by ${formatBytes(saved)} for fast delivery).`
        );
      } else {
        setUploadNotice(
          `Added ${compressedUrls.length} photo${compressedUrls.length > 1 ? "s" : ""}.`
        );
      }

      if (files.length > remainingSlots) {
        setUploadError("Only the first 10 photos can be included per card.");
      }
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : "Could not process selected photo."
      );
    } finally {
      setProcessing(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span
            className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em]"
            style={{ color: themeColor }}
          >
            <Heart className="w-3 h-3 fill-current" />
            Step 3 of 4 • Optional
          </span>
          <h2 className="font-display text-2xl sm:text-3xl text-[#3b2624] mt-1">
            Tuck In Polaroid Memories
          </h2>
          <p className="text-[#7c635e] text-sm mt-1">
            Add up to 10 favorite photos — we&apos;ll frame them as keepsake Polaroids with washi tape.
          </p>
        </div>

        <WishCatMascot
          mood="memories"
          themeColor={themeColor}
          size="sm"
          className="hidden sm:inline-flex flex-shrink-0"
        />
      </div>

      {/* Dropzone */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => !processing && fileInputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            fileInputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          void handleFiles(e.dataTransfer.files);
        }}
        className={`rounded-3xl border-2 border-dashed p-8 text-center transition-all cursor-pointer ${
          isDragging
            ? "bg-[#fff4ee] scale-[1.01]"
            : "border-[#ebd4cb] bg-[#fffaf6]/85 hover:bg-[#fff4ee] hover:border-[#dfb8aa]"
        }`}
        style={isDragging ? { borderColor: themeColor } : {}}
      >
        <div
          className="w-12 h-12 rounded-2xl mx-auto mb-3 flex items-center justify-center bg-white border border-[#f1ddd6] shadow-2xs"
          style={{ color: themeColor }}
        >
          {processing ? (
            <Loader2 className="w-6 h-6 animate-spin" />
          ) : (
            <ImagePlus className="w-6 h-6" />
          )}
        </div>
        <p className="text-sm font-bold text-[#3b2624]">
          {processing
            ? "Gently optimizing your memories..."
            : "Click or drop your favorite snapshots here"}
        </p>
        <p className="text-xs text-[#9e7d77] mt-1">
          JPG, PNG, WEBP, GIF • Up to 10 Polaroids ({photos.length}/10 added)
        </p>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => void handleFiles(e.target.files)}
        />
      </div>

      {uploadError && (
        <div className="rounded-2xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs sm:text-sm text-rose-700 font-semibold">
          {uploadError}
        </div>
      )}

      {uploadNotice && !uploadError && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs sm:text-sm text-emerald-800 font-semibold">
          {uploadNotice}
        </div>
      )}

      {/* Polaroid Photo Scrapbook Grid */}
      {photos.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
          {photos.map((photo, i) => (
            <div
              key={i}
              className={`relative rounded-2xl border border-[#f1ddd6] bg-white p-3 pb-3.5 shadow-sm space-y-2.5 transition-transform hover:rotate-0 ${
                i % 2 === 0 ? "-rotate-[0.6deg]" : "rotate-[0.6deg]"
              }`}
            >
              {/* Cute pastel washi tape strip */}
              <div
                aria-hidden="true"
                className={`absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-4 rounded-xs z-10 pointer-events-none ${
                  i % 2 === 0 ? "washi-tape -rotate-2" : "washi-tape-mint rotate-2"
                }`}
              />

              <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-[#fdf2ec]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo}
                  alt={`Uploaded photo ${i + 1}`}
                  className="w-full h-full object-cover"
                />

                {i === 0 && (
                  <span
                    className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-white shadow-sm"
                    style={{ backgroundColor: themeColor }}
                  >
                    Cover
                  </span>
                )}

                <div className="absolute top-2 right-2 flex items-center gap-1">
                  {i > 0 && (
                    <button
                      type="button"
                      onClick={() => movePhoto(i, i - 1)}
                      aria-label="Move photo earlier"
                      className="w-7 h-7 rounded-full bg-white/85 backdrop-blur-xs text-[#3b2624] flex items-center justify-center hover:bg-white transition-colors cursor-pointer shadow-xs"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                  )}
                  {i < photos.length - 1 && (
                    <button
                      type="button"
                      onClick={() => movePhoto(i, i + 1)}
                      aria-label="Move photo later"
                      className="w-7 h-7 rounded-full bg-white/85 backdrop-blur-xs text-[#3b2624] flex items-center justify-center hover:bg-white transition-colors cursor-pointer shadow-xs"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => removePhoto(i)}
                    aria-label="Remove photo"
                    className="w-7 h-7 rounded-full bg-rose-500/90 backdrop-blur-xs text-white flex items-center justify-center hover:bg-rose-600 transition-colors cursor-pointer shadow-xs"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <input
                type="text"
                value={photoCaptions[i] ?? ""}
                maxLength={120}
                onChange={(e) => setPhotoCaption(i, e.target.value)}
                placeholder={`Handwrite a caption for memory #${i + 1}...`}
                className="w-full px-3 py-1.5 rounded-xl border border-[#f5e7e1] bg-[#fffaf6] font-handwriting text-lg text-[#3b2624] placeholder:text-[#b49b95] placeholder:font-sans placeholder:text-xs"
              />
            </div>
          ))}
        </div>
      )}

      <div className="flex gap-3 pt-1">
        <button
          type="button"
          onClick={onBack}
          className="px-5 py-3.5 rounded-2xl border border-[#f1ddd6] text-[#5a3b37] font-bold hover:bg-[#fff2ed] transition-colors btn-press cursor-pointer inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={processing}
          className="flex-1 py-3.5 px-6 rounded-2xl text-white font-bold transition-all hover:opacity-95 btn-press disabled:opacity-50 cursor-pointer inline-flex items-center justify-center gap-2 shadow-sm"
          style={{ backgroundColor: themeColor }}
        >
          <span>
            {photos.length > 0
              ? `Continue with ${photos.length} Polaroid${photos.length > 1 ? "s" : ""}`
              : "Skip Photos & Review"}
          </span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
