"use client";

import React, { useState } from "react";
import { useCreator } from "@/context/CreatorContext";
import { Button } from "@/components/ui/Button";
import { ArrowLeft, ArrowRight, RefreshCw, CheckCircle2 } from "lucide-react";

export function StepWish() {
  const {
    message,
    wishSuggestions,
    refreshSuggestions,
    updateField,
    nextStep,
    prevStep,
    errorMessage,
  } = useCreator();

  const [isRotating, setIsRotating] = useState(false);

  const handleShuffle = () => {
    setIsRotating(true);
    refreshSuggestions();
    setTimeout(() => setIsRotating(false), 500);
  };

  return (
    <div className="space-y-6 animate-[fadeIn_0.25s_ease-out]">
      <div className="text-center">
        <h2 className="text-2xl sm:text-3xl font-black text-stone-900 dark:text-white tracking-tight">
          Pick or Write a Wish
        </h2>
        <p className="text-sm text-stone-500 dark:text-stone-400 mt-1">
          Select one of our cat-crafted wishes or edit it freely!
        </p>
      </div>

      {errorMessage && (
        <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-sm font-medium text-center">
          {errorMessage}
        </div>
      )}

      {/* Suggested Wishes header + Shuffle button */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
          Suggestions for you
        </span>
        <button
          type="button"
          onClick={handleShuffle}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 dark:text-amber-400 hover:text-amber-700 active:scale-95 transition-all cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRotating ? "animate-spin" : ""}`} />
          Shuffle suggestions
        </button>
      </div>

      {/* Suggestions List */}
      <div className="space-y-2.5 max-h-[290px] overflow-y-auto pr-1">
        {wishSuggestions.map((suggestion, idx) => {
          const isSelected = message === suggestion;
          return (
            <div
              key={idx}
              onClick={() => updateField("message", suggestion)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") updateField("message", suggestion);
              }}
              className={`p-3.5 rounded-2xl border-2 transition-all cursor-pointer select-none text-left flex items-start gap-3 ${
                isSelected
                  ? "bg-amber-500/10 border-amber-500 text-stone-900 dark:text-white shadow-sm"
                  : "bg-white dark:bg-stone-800 border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:border-amber-300"
              }`}
            >
              <div className="shrink-0 mt-0.5">
                {isSelected ? (
                  <CheckCircle2 className="w-5 h-5 text-amber-500" />
                ) : (
                  <div className="w-5 h-5 rounded-full border-2 border-stone-300 dark:border-stone-600" />
                )}
              </div>
              <p className="text-sm font-medium leading-relaxed">
                &ldquo;{suggestion}&rdquo;
              </p>
            </div>
          );
        })}
      </div>

      {/* Custom Textarea for customization */}
      <div className="space-y-2">
        <label
          htmlFor="customMessage"
          className="block text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400"
        >
          Customize Wish Message
        </label>
        <textarea
          id="customMessage"
          rows={3}
          value={message}
          onChange={(e) => updateField("message", e.target.value)}
          placeholder="Personalize your wish message here..."
          maxLength={500}
          className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-stone-800 border-2 border-stone-200 dark:border-stone-700 focus:border-amber-500 dark:focus:border-amber-400 focus:outline-none text-sm leading-relaxed text-stone-900 dark:text-white transition-all shadow-sm"
        />
        <div className="flex justify-between text-[11px] text-stone-400">
          <span>Purr-sonalize with memories!</span>
          <span>{message.length} / 500</span>
        </div>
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
          Choose Cat & Frame
        </Button>
      </div>
    </div>
  );
}
