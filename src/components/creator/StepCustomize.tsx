"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { useCreator } from "@/context/CreatorContext";
import { CAT_CHARACTERS, FRAME_OPTIONS } from "@/lib/constants";
import { CatId, FrameId } from "@/types/card";
import { CatRenderer } from "@/components/cats/CatRenderer";
import { PrivacyNotice } from "@/components/ui/PrivacyNotice";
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
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
          Style & <span className="loving-gradient-text">Feline Companion</span>
        </h2>
        <p className="text-xs sm:text-sm text-pink-200/70 mt-1">
          Pick your delivery cat, photo frame, and attach cherished memories.
        </p>
      </div>

      {errorMessage && (
        <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs sm:text-sm font-medium text-center">
          {errorMessage}
        </div>
      )}

      {/* 1. CHOOSE CAT CHARACTER */}
      <div className="space-y-3">
        <label className="block text-xs font-semibold uppercase tracking-wider text-pink-300">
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
                className={`p-2.5 sm:p-3 rounded-2xl border transition-all cursor-pointer flex flex-col items-center text-center relative ${
                  isSelected
                    ? "bg-gradient-to-b from-rose-500/20 to-purple-600/20 border-pink-400 ring-2 ring-pink-400/40 shadow-lg shadow-pink-500/15"
                    : "bg-[#150b24]/90 border-pink-500/20 hover:border-pink-400/50 hover:bg-[#1c0f33]"
                }`}
              >
                {isSelected && (
                  <div className="absolute top-2 right-2">
                    <CheckCircle2 className="w-4 h-4 text-pink-400" />
                  </div>
                )}
                <div className="w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center">
                  <CatRenderer catId={cat.id} className="w-full h-full" interactive={false} />
                </div>
                <span className="text-xs sm:text-sm font-bold text-white mt-1">
                  {cat.tagline.replace("The ", "")}
                </span>
                <span className="text-[10px] text-pink-200/60 line-clamp-1">
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. CHOOSE FRAME */}
      <div className="space-y-3">
        <label className="block text-xs font-semibold uppercase tracking-wider text-pink-300">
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
                className={`p-3 rounded-2xl border transition-all cursor-pointer flex flex-col items-center text-center ${
                  isSelected
                    ? "bg-gradient-to-b from-rose-500/20 to-purple-600/20 border-pink-400 text-pink-200 shadow-md shadow-pink-500/10"
                    : "bg-[#150b24]/90 border-pink-500/20 text-pink-100/80 hover:border-pink-400/50 hover:bg-[#1c0f33]"
                }`}
              >
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-1.5 ${f.previewClass}`}>
                  <span className="text-xs font-bold">🖼️</span>
                </div>
                <span className="text-xs font-medium">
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
          <label className="block text-xs font-semibold uppercase tracking-wider text-pink-300">
            3. Add Photos of {receiverName || "Friend"} (Optional)
          </label>
          <span className="text-[11px] font-bold text-pink-300">
            {photoBase64List.length} / 5 photos
          </span>
        </div>

        {photoError && (
          <div className="text-xs text-rose-400 font-medium">{photoError}</div>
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
              className="relative aspect-square rounded-2xl overflow-hidden border border-pink-400/40 shadow-sm group"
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
                className="absolute top-1 right-1 w-6 h-6 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-md hover:bg-rose-600 active:scale-90 transition-all cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
              <span className="absolute bottom-1 left-1 bg-black/70 text-pink-300 text-[9px] font-bold px-1.5 py-0.5 rounded">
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
              className="aspect-square rounded-2xl border-2 border-dashed border-pink-500/30 bg-[#150b24]/60 hover:bg-rose-950/25 hover:border-pink-400/60 transition-all cursor-pointer flex flex-col items-center justify-center gap-1 group text-center p-2"
            >
              {isCompressing ? (
                <span className="text-[10px] text-pink-300 font-medium">Compressing...</span>
              ) : (
                <>
                  <div className="w-8 h-8 rounded-full bg-pink-500/10 text-pink-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {photoBase64List.length === 0 ? <Camera className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                  <span className="text-[10px] font-medium text-pink-200/80">
                    {photoBase64List.length === 0 ? "Add Photos" : "Add More"}
                  </span>
                </>
              )}
            </button>
          )}
        </div>

        <p className="text-[11px] text-pink-200/50">
          Upload up to 5 photos. Client-compressed for lightning-fast mobile loading.
        </p>

        {/* Privacy badge */}
        <PrivacyNotice />
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={prevStep}
          className="px-5 py-3.5 rounded-2xl bg-[#150b24] border border-pink-500/25 hover:border-pink-400/50 text-pink-200 font-medium text-sm transition-all cursor-pointer flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
        <button
          type="button"
          onClick={() => nextStep()}
          className="flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 text-white font-bold text-sm shadow-xl shadow-rose-500/25 hover:shadow-pink-500/40 hover:scale-[1.01] active:scale-98 transition-all cursor-pointer"
        >
          <span>Preview Experience</span>
          <ArrowRight className="w-4 h-4 text-white" />
        </button>
      </div>
    </div>
  );
}
