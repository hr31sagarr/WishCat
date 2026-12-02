"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { useCreator } from "@/context/CreatorContext";
import { CAT_CHARACTERS, FRAME_OPTIONS } from "@/lib/constants";
import { CatId, FrameId } from "@/types/card";
import { CatRenderer } from "@/components/cats/CatRenderer";
import { PrivacyNotice } from "@/components/ui/PrivacyNotice";
import { compressImage } from "@/lib/compression";
import { ArrowLeft, ArrowRight, Camera, Trash2, CheckCircle2, Plus, Palette } from "lucide-react";

export function StepCustomize() {
  const {
    catId,
    frameId,
    photoBase64List,
    receiverName,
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
      {/* Step heading */}
      <div className="text-center pb-2">
        <div className="w-12 h-12 rounded-2xl bg-pink-50 dark:bg-pink-500/15 border border-pink-200 dark:border-pink-500/30 flex items-center justify-center mx-auto mb-3">
          <Palette className="w-6 h-6 text-pink-500 dark:text-pink-400" />
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
          Style & Feline Companion
        </h2>
        <p className="text-sm text-[var(--text-muted)] mt-1">
          Pick your delivery cat, photo frame, and attach cherished memories.
        </p>
      </div>

      {/* Error */}
      {errorMessage && (
        <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 text-rose-700 dark:text-rose-300 text-sm font-medium text-center">
          {errorMessage}
        </div>
      )}

      {/* 1. Choose Cat */}
      <div className="space-y-3">
        <label className="block text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
          1. Choose Your Delivery Cat
        </label>
        <div className="grid grid-cols-3 gap-3">
          {CAT_CHARACTERS.map((cat) => {
            const isSelected = catId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => updateField("catId", cat.id as CatId)}
                className={`relative p-3 rounded-2xl border-2 transition-all cursor-pointer flex flex-col items-center text-center ${
                  isSelected
                    ? "bg-[var(--accent-soft)] border-[var(--accent)] shadow-[0_0_0_3px_var(--accent-soft),0_4px_16px_rgba(244,63,94,0.2)]"
                    : "bg-[var(--surface)] border-[var(--border)] hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
                }`}
              >
                {isSelected && (
                  <div className="absolute top-2 right-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--accent)]" />
                  </div>
                )}
                <div className="w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center">
                  <CatRenderer catId={cat.id} className="w-full h-full" interactive={false} />
                </div>
                <span className={`text-xs sm:text-sm font-bold mt-1 ${isSelected ? "text-[var(--accent)]" : "text-[var(--text-primary)]"}`}>
                  {cat.tagline.replace("The ", "")}
                </span>
                <span className="text-[10px] text-[var(--text-muted)] line-clamp-1 mt-0.5">
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Choose Frame */}
      <div className="space-y-3">
        <label className="block text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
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
                className={`p-3 rounded-xl border-2 transition-all cursor-pointer flex flex-col items-center text-center ${
                  isSelected
                    ? "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)] shadow-[0_0_0_3px_var(--accent-soft)]"
                    : "bg-[var(--surface)] border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] hover:bg-[var(--accent-soft)]"
                }`}
              >
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-1.5 ${f.previewClass}`}>
                  <span className="text-xs font-bold">🖼️</span>
                </div>
                <span className="text-xs font-semibold">{f.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Photo Upload */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="block text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
            3. Add Photos of {receiverName || "Friend"}{" "}
            <span className="text-[10px] font-normal normal-case text-[var(--text-muted)]">(optional)</span>
          </label>
          <span className="text-[11px] font-bold text-[var(--accent)]">
            {photoBase64List.length} / 5
          </span>
        </div>

        {photoError && (
          <div className="text-xs text-rose-600 dark:text-rose-400 font-medium">{photoError}</div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp"
          onChange={handlePhotoSelect}
          className="hidden"
        />

        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
          {photoBase64List.map((photo, idx) => (
            <div
              key={idx}
              className="relative aspect-square rounded-xl overflow-hidden border border-[var(--border)] group shadow-sm"
            >
              <Image
                src={photo}
                alt={`Uploaded ${idx + 1}`}
                fill
                className="object-cover"
                unoptimized
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all" />
              <button
                type="button"
                onClick={() => removePhoto(idx)}
                aria-label={`Remove photo ${idx + 1}`}
                className="absolute top-1 right-1 w-6 h-6 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-md hover:bg-rose-600 active:scale-90 transition-all cursor-pointer opacity-0 group-hover:opacity-100"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
              <span className="absolute bottom-1 left-1 bg-black/60 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                #{idx + 1}
              </span>
            </div>
          ))}

          {/* Add more slot */}
          {photoBase64List.length < 5 && (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isCompressing}
              className="aspect-square rounded-xl border-2 border-dashed border-[var(--border)] bg-[var(--bg-subtle)] hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] transition-all cursor-pointer flex flex-col items-center justify-center gap-1.5 group text-center p-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isCompressing ? (
                <span className="text-[10px] text-[var(--text-muted)] font-medium">Compressing…</span>
              ) : (
                <>
                  <div className="w-8 h-8 rounded-full bg-[var(--border)] flex items-center justify-center group-hover:scale-110 group-hover:bg-[var(--accent-soft)] transition-all">
                    {photoBase64List.length === 0
                      ? <Camera className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent)]" />
                      : <Plus className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent)]" />
                    }
                  </div>
                  <span className="text-[10px] font-medium text-[var(--text-muted)] group-hover:text-[var(--accent)]">
                    {photoBase64List.length === 0 ? "Add Photos" : "Add More"}
                  </span>
                </>
              )}
            </button>
          )}
        </div>

        <p className="text-[11px] text-[var(--text-muted)]">
          Upload up to 5 photos. Client-compressed for lightning-fast mobile loading.
        </p>
        <PrivacyNotice />
      </div>

      {/* Navigation */}
      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={prevStep}
          className="btn-secondary px-5 py-3.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
        <button
          type="button"
          onClick={() => nextStep()}
          className="btn-primary flex-1 py-3.5"
        >
          <span>Preview Experience</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </button>
      </div>
    </div>
  );
}
