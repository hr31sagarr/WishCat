"use client";

import React, { useState } from "react";
import { useCreator } from "@/context/CreatorContext";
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
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
          Select or Write Your Wish
        </h2>
        <p className="text-xs sm:text-sm text-stone-400 mt-1">
          Pick one of our curated birthday wishes or craft a personal message.
        </p>
      </div>

      {errorMessage && (
        <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs sm:text-sm font-medium text-center">
          {errorMessage}
        </div>
      )}

      {/* Suggested Wishes header + Shuffle button */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-amber-300">
          Curated Suggestions
        </span>
        <button
          type="button"
          onClick={handleShuffle}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300 hover:text-amber-200 active:scale-95 transition-all cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRotating ? "animate-spin text-amber-400" : ""}`} />
          <span>Shuffle wishes</span>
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
                  ? "bg-gradient-to-r from-rose-500/25 to-pink-500/25 border-pink-400 text-white shadow-md shadow-rose-500/20 scale-[1.01]"
                  : "bg-[#140b24] border-pink-500/20 text-pink-200/80 hover:border-pink-400/40"
              }`}
            >
              <div className="shrink-0 mt-0.5">
                {isSelected ? (
                  <CheckCircle2 className="w-5 h-5 text-rose-400" />
                ) : (
                  <div className="w-5 h-5 rounded-full border border-pink-500/30" />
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
          className="block text-xs font-bold uppercase tracking-wider text-pink-300"
        >
          Personalize Wish Message
        </label>
        <textarea
          id="customMessage"
          rows={3}
          value={message}
          onChange={(e) => updateField("message", e.target.value)}
          placeholder="Personalize your wish message here..."
          maxLength={500}
          className="w-full px-4 py-3.5 rounded-2xl bg-[#140b24] border-2 border-pink-500/30 focus:border-pink-300 focus:outline-none text-sm leading-relaxed text-white placeholder-pink-300/40 transition-all shadow-inner font-medium"
        />
        <div className="flex justify-between text-[11px] text-pink-300/70">
          <span>Make it personal & memorable! 💕</span>
          <span>{message.length} / 500</span>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={prevStep}
          className="px-5 py-3.5 rounded-2xl bg-[#140b24] border border-pink-500/30 hover:border-pink-400 text-pink-200 font-semibold text-sm transition-all cursor-pointer flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
        <button
          type="button"
          onClick={() => nextStep()}
          className="flex-1 flex items-center justify-center gap-2.5 py-4 px-6 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 text-white font-bold text-sm shadow-xl shadow-rose-500/35 hover:scale-[1.02] active:scale-98 transition-all cursor-pointer"
        >
          <span>Choose Cat & Frame</span>
          <ArrowRight className="w-4 h-4 text-white" />
        </button>
      </div>
    </div>
  );
}
