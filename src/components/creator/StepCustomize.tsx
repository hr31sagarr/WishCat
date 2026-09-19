"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { useCreator } from "@/context/CreatorContext";
import { CAT_CHARACTERS, FRAME_OPTIONS } from "@/lib/constants";
import { CatId, FrameId } from "@/types/card";
import { CatRenderer } from "@/components/cats/CatRenderer";
import { PrivacyNotice } from "@/components/ui/PrivacyNotice";
import { Button } from "@/components/ui/Button";
import { compressImage } from "@/lib/compression";
import { ArrowLeft, ArrowRight, Camera, Trash2, CheckCircle2, Plus } from "lucide-react";

export function StepCustomize() {
  const {
    catId,
    frameId,
    photoBase64List,
    receiverName,
    occasion,
    updateField,
    addPhotos,
    removePhoto,
    nextStep,
    prevStep,
    errorMessage,
  } = useCreator();

  const [isCompressing, setIsCompressing] = useState(false);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const remainingSlots = 5 - photoBase64List.length;
    if (remainingSlots <= 0) {
      setPhotoError("Maximum 5 photos allowed.");
      return;
    }

    const filesToProcess = Array.from(files).slice(0, remainingSlots);
    setPhotoError(null);

    try {
      setIsCompressing(true);
      const compressedResults: string[] = [];

      for (const file of filesToProcess) {
        const compressed = await compressImage(file, 1200, 480 * 1024);
        compressedResults.push(compressed);
      }

      addPhotos(compressedResults);
    } catch (err) {
      setPhotoError(err instanceof Error ? err.message : "Failed to process photos.");
    } finally {
      setIsCompressing(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-7 animate-[fadeIn_0.25s_ease-out]">
      <div className="text-center">
        <h2 className="text-2xl sm:text-3xl font-black text-stone-900 dark:text-white tracking-tight">
          Style & Cat Mascot
        </h2>
        <p className="text-sm text-stone-500 dark:text-stone-400 mt-1">
          Pick your delivery cat, photo frame, and add pictures!
        </p>
      </div>

      {errorMessage && (
        <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-sm font-medium text-center">
          {errorMessage}
        </div>
      )}

      {/* 1. CHOOSE CAT CHARACTER */}
      <div className="space-y-3">
        <label className="block text-sm font-bold text-stone-800 dark:text-stone-200">
          1. Choose Your Delivery Cat
        </label>
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
          {CAT_CHARACTERS.map((cat) => {
            const isSelected = catId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => updateField("catId", cat.id as CatId)}
                className={`p-2.5 sm:p-3 rounded-2xl border-2 transition-all cursor-pointer flex flex-col items-center text-center relative ${
                  isSelected
                    ? "bg-amber-500/10 border-amber-500 ring-2 ring-amber-500/30 shadow-md"
                    : "bg-white dark:bg-stone-800 border-stone-200 dark:border-stone-700 hover:border-stone-300"
                }`}
              >
                {isSelected && (
                  <div className="absolute top-2 right-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-500 fill-amber-500/20" />
                  </div>
                )}
                <div className="w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center">
                  <CatRenderer catId={cat.id} className="w-full h-full" interactive={false} />
                </div>
                <span className="text-xs sm:text-sm font-black text-stone-900 dark:text-white mt-1">
                  {cat.tagline.replace("The ", "")}
                </span>
                <span className="text-[10px] text-stone-500 dark:text-stone-400 line-clamp-1">
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. CHOOSE FRAME */}
      <div className="space-y-3">
        <label className="block text-sm font-bold text-stone-800 dark:text-stone-200">
          2. Choose a Photo Frame
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {FRAME_OPTIONS.map((f) => {
            const isSelected = frameId === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => updateField("frameId", f.id as FrameId)}
                className={`p-3 rounded-2xl border-2 transition-all cursor-pointer flex flex-col items-center text-center ${
                  isSelected
                    ? "bg-amber-500/10 border-amber-500 shadow-md"
                    : "bg-white dark:bg-stone-800 border-stone-200 dark:border-stone-700 hover:border-stone-300"
                }`}
              >
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-1.5 ${f.previewClass}`}>
                  <span className="text-xs font-bold">🖼️</span>
                </div>
                <span className="text-xs font-bold text-stone-800 dark:text-stone-200">
                  {f.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. MULTI-PHOTO UPLOAD */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="block text-sm font-bold text-stone-800 dark:text-stone-200">
            3. Add Photos of {receiverName || "Friend"} (Optional)
          </label>
          <span className="text-[11px] font-semibold text-amber-600 dark:text-amber-400">
            {photoBase64List.length} / 5 photos
          </span>
        </div>

        {photoError && (
          <div className="text-xs text-rose-500 font-medium">{photoError}</div>
        )}

        {/* Hidden file input supporting multiple selection */}
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp"
          onChange={handlePhotoSelect}
          className="hidden"
        />

        {/* Photo Gallery Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
          {photoBase64List.map((photo, idx) => (
            <div
              key={idx}
              className="relative aspect-square rounded-2xl overflow-hidden border-2 border-amber-400 shadow-sm group"
            >
              <Image
                src={photo}
                alt={`Uploaded ${idx + 1}`}
                fill
                className="object-cover"
                unoptimized
              />
              <button
                type="button"
                onClick={() => removePhoto(idx)}
                aria-label={`Remove photo ${idx + 1}`}
                className="absolute top-1 right-1 w-6 h-6 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-md hover:bg-rose-600 active:scale-90 transition-all"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
              <span className="absolute bottom-1 left-1 bg-black/60 text-white text-[9px] font-bold px-1.5 py-0.2 rounded">
                #{idx + 1}
              </span>
            </div>
          ))}

          {/* Add more photo slot (if < 5) */}
          {photoBase64List.length < 5 && (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isCompressing}
              className="aspect-square rounded-2xl border-2 border-dashed border-stone-300 dark:border-stone-700 bg-white/50 dark:bg-stone-800/50 hover:bg-amber-50/50 dark:hover:bg-amber-950/20 transition-all cursor-pointer flex flex-col items-center justify-center gap-1 group text-center p-2"
            >
              {isCompressing ? (
                <span className="text-[10px] text-amber-500 font-bold">Compressing...</span>
              ) : (
                <>
                  <div className="w-8 h-8 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {photoBase64List.length === 0 ? <Camera className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                  <span className="text-[10px] font-bold text-stone-600 dark:text-stone-300">
                    {photoBase64List.length === 0 ? "Add Photos" : "Add More"}
                  </span>
                </>
              )}
            </button>
          )}
        </div>

        <p className="text-[11px] text-stone-400">
          Upload up to 5 photos. Each image is compressed on your device (&lt; 500 KB) for ultra-fast loading.
        </p>

        {/* Privacy badge */}
        <PrivacyNotice />
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-3 pt-2">
        <Button
          variant="secondary"
          size="lg"
          onClick={prevStep}
          leftIcon={<ArrowLeft className="w-5 h-5" />}
        >
          Back
        </Button>
        <Button
          fullWidth
          size="lg"
          onClick={() => nextStep()}
          rightIcon={<ArrowRight className="w-5 h-5" />}
        >
          Preview Card & Cake
        </Button>
      </div>
    </div>
  );
}
