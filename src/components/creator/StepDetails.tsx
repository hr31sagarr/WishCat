"use client";

import React from "react";
import { useCreator } from "@/context/CreatorContext";
import { RELATIONS, TONES } from "@/lib/constants";
import { Relation, Tone } from "@/types/card";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Sparkles } from "lucide-react";

export function StepDetails() {
  const {
    occasion,
    receiverName,
    ageOrYears,
    relation,
    tone,
    updateField,
    nextStep,
    errorMessage,
  } = useCreator();

  const isBirthday = occasion === "birthday";

  return (
    <div className="space-y-6 animate-[fadeIn_0.25s_ease-out]">
      <div className="text-center">
        <h2 className="text-2xl sm:text-3xl font-black text-stone-900 dark:text-white tracking-tight">
          Who is this for?
        </h2>
        <p className="text-sm text-stone-500 dark:text-stone-400 mt-1">
          Tell us about the lucky person getting this furry surprise!
        </p>
      </div>

      {errorMessage && (
        <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-sm font-medium text-center">
          {errorMessage}
        </div>
      )}

      {/* Receiver Name */}
      <div className="space-y-2">
        <label
          htmlFor="receiverName"
          className="block text-sm font-bold text-stone-800 dark:text-stone-200"
        >
          Receiver&apos;s Name <span className="text-rose-500">*</span>
        </label>
        <input
          id="receiverName"
          type="text"
          value={receiverName}
          onChange={(e) => updateField("receiverName", e.target.value)}
          placeholder="e.g. Maya, Jordan, Grandma Lucy..."
          maxLength={60}
          className="w-full px-4 py-3.5 rounded-2xl bg-white dark:bg-stone-800 border-2 border-stone-200 dark:border-stone-700 focus:border-amber-500 dark:focus:border-amber-400 focus:outline-none text-base text-stone-900 dark:text-white transition-all shadow-sm"
        />
      </div>

      {/* Age or Years Together */}
      <div className="space-y-2">
        <label
          htmlFor="ageOrYears"
          className="block text-sm font-bold text-stone-800 dark:text-stone-200"
        >
          {isBirthday ? "Turning Age (Optional)" : "Years Celebrated (Optional)"}
        </label>
        <input
          id="ageOrYears"
          type="number"
          min={1}
          max={120}
          value={ageOrYears ?? ""}
          onChange={(e) =>
            updateField(
              "ageOrYears",
              e.target.value ? parseInt(e.target.value, 10) : null
            )
          }
          placeholder={isBirthday ? "e.g. 25" : "e.g. 5"}
          className="w-full px-4 py-3.5 rounded-2xl bg-white dark:bg-stone-800 border-2 border-stone-200 dark:border-stone-700 focus:border-amber-500 dark:focus:border-amber-400 focus:outline-none text-base text-stone-900 dark:text-white transition-all shadow-sm"
        />
      </div>

      {/* Relation Chips */}
      <div className="space-y-2">
        <label className="block text-sm font-bold text-stone-800 dark:text-stone-200">
          Your Relation
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {RELATIONS.map((rel) => {
            const isSelected = relation === rel.id;
            return (
              <button
                key={rel.id}
                type="button"
                onClick={() => updateField("relation", rel.id as Relation)}
                className={`px-3 py-2.5 rounded-2xl text-xs sm:text-sm font-bold border-2 transition-all select-none cursor-pointer text-center ${
                  isSelected
                    ? "bg-amber-500 border-amber-500 text-white shadow-md shadow-amber-500/20"
                    : "bg-white dark:bg-stone-800 border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:border-stone-300"
                }`}
              >
                {rel.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tone Selection */}
      <div className="space-y-2">
        <label className="block text-sm font-bold text-stone-800 dark:text-stone-200">
          Vibe / Tone
        </label>
        <div className="grid grid-cols-3 gap-2.5">
          {TONES.map((t) => {
            const isSelected = tone === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => updateField("tone", t.id as Tone)}
                className={`p-3 rounded-2xl border-2 transition-all select-none cursor-pointer flex flex-col items-center text-center ${
                  isSelected
                    ? "bg-orange-500/10 border-orange-500 text-orange-600 dark:text-orange-400 shadow-md"
                    : "bg-white dark:bg-stone-800 border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-300 hover:border-stone-300"
                }`}
              >
                <span className="text-2xl sm:text-3xl mb-1">{t.emoji}</span>
                <span className="text-xs sm:text-sm font-black">{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Next button */}
      <div className="pt-4">
        <Button
          fullWidth
          size="lg"
          onClick={() => nextStep()}
          rightIcon={<ArrowRight className="w-5 h-5" />}
        >
          Choose Wish Message
        </Button>
      </div>
    </div>
  );
}
