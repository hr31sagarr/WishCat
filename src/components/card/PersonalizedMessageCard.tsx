"use client";

import React from "react";
import { CatRenderer } from "@/components/cats/CatRenderer";
import { CatId, Tone, Relation } from "@/types/card";
import { CAT_CHARACTERS, TONES } from "@/lib/constants";
import { Sparkles, Calendar, Heart, Quote } from "lucide-react";

interface PersonalizedMessageCardProps {
  receiverName: string;
  message: string;
  tone: Tone;
  catId: CatId;
  relation: Relation;
  birthdayDate?: string | null;
  createdAt?: string;
}

export function PersonalizedMessageCard({
  receiverName,
  message,
  tone,
  catId,
  relation,
  birthdayDate,
  createdAt,
}: PersonalizedMessageCardProps) {
  const catMeta = CAT_CHARACTERS.find((c) => c.id === catId) || CAT_CHARACTERS[0];
  const toneMeta = TONES.find((t) => t.id === tone) || TONES[0];

  const displayDate = birthdayDate
    ? new Date(birthdayDate).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
      })
    : createdAt
    ? new Date(createdAt).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : new Date().toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
      });

  return (
    <section className="w-full max-w-xl mx-auto my-8 px-4" aria-label="Personalized birthday message">
      <div className="relative rounded-3xl p-6 sm:p-10 glass-luxury shadow-2xl overflow-hidden transition-all">
        {/* Subtle ambient gold & rose background light */}
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-amber-400/8 dark:bg-amber-400/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-rose-400/8 dark:bg-rose-400/5 blur-3xl pointer-events-none" />

        {/* Top Header with Date & Tone Tag */}
        <div className="relative z-10 flex items-center justify-between border-b border-stone-200/60 dark:border-stone-800/80 pb-4 mb-6 text-xs text-stone-500 dark:text-stone-400">
          <div className="flex items-center gap-1.5 font-medium">
            <Calendar className="w-3.5 h-3.5 text-amber-500" />
            <span>{displayDate}</span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 font-bold text-[11px]">
            <span>{toneMeta.emoji}</span>
            <span>{toneMeta.label}</span>
          </div>
        </div>

        {/* Messenger Cat Portrait */}
        <div className="relative z-10 flex items-center gap-4 mb-6">
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-2xl bg-amber-500/10 dark:bg-stone-800/80 border border-amber-500/20 p-1 flex items-center justify-center shadow-md">
            <CatRenderer catId={catId} className="w-full h-full" isAnimated={true} interactive={true} />
          </div>
          <div>
            <span className="text-[11px] uppercase tracking-wider font-bold text-amber-600 dark:text-amber-400 block">
              A Personal Note For
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white">
              {receiverName}
            </h3>
            <span className="text-xs text-stone-400 dark:text-stone-500">
              Delivered with love by {catMeta.name}
            </span>
          </div>
        </div>

        {/* The Heartfelt Message Body */}
        <div className="relative z-10 my-6 pl-4 sm:pl-6 border-l-2 border-amber-500/40 dark:border-amber-500/30">
          <Quote className="w-6 h-6 text-amber-500/30 mb-2" />
          <p className="font-serif text-lg sm:text-2xl text-stone-800 dark:text-stone-100 font-normal leading-relaxed italic">
            &ldquo;{message}&rdquo;
          </p>
        </div>

        {/* Footer with Relation / Signature */}
        <div className="relative z-10 pt-4 border-t border-stone-200/60 dark:border-stone-800/80 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold text-stone-500 dark:text-stone-400">
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>Dedicated to a wonderful {relation}</span>
          </div>

          <div className="text-[11px] font-bold text-amber-600 dark:text-amber-400 tracking-wide uppercase">
            WishCat Express 🐾
          </div>
        </div>
      </div>
    </section>
  );
}
