"use client";

import React, { useState } from "react";
import { useCreator } from "@/context/CreatorContext";
import { ArrowLeft, ArrowRight, RefreshCw, CheckCircle2, MessageSquare } from "lucide-react";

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
      {/* Step heading */}
      <div className="text-center pb-2">
        <div className="w-12 h-12 rounded-2xl bg-purple-50 dark:bg-purple-500/15 border border-purple-200 dark:border-purple-500/30 flex items-center justify-center mx-auto mb-3">
          <MessageSquare className="w-6 h-6 text-purple-500 dark:text-purple-400" />
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
          Select or Write Your Wish
        </h2>
        <p className="text-sm text-[var(--text-muted)] mt-1">
          Pick one of our curated birthday wishes or craft a personal message.
        </p>
      </div>

      {/* Error */}
      {errorMessage && (
        <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 text-rose-700 dark:text-rose-300 text-sm font-medium text-center">
          {errorMessage}
        </div>
      )}

      {/* Suggestions header */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
          Curated Suggestions
        </span>
        <button
          type="button"
          onClick={handleShuffle}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] active:scale-95 transition-all cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 transition-transform ${isRotating ? "animate-spin" : ""}`} />
          <span>Shuffle</span>
        </button>
      </div>

      {/* Suggestions List */}
      <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1 scrollbar-thin">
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
              className={`p-3.5 rounded-xl border transition-all cursor-pointer select-none text-left flex items-start gap-3 ${
                isSelected
                  ? "bg-[var(--accent-soft)] border-[var(--accent)] shadow-[0_0_0_3px_var(--accent-soft)]"
                  : "bg-[var(--surface)] border-[var(--border)] hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
              }`}
            >
              <div className="shrink-0 mt-0.5">
                {isSelected ? (
                  <CheckCircle2 className="w-4.5 h-4.5 text-[var(--accent)]" />
                ) : (
                  <div className="w-4.5 h-4.5 rounded-full border-2 border-[var(--border)]" />
                )}
              </div>
              <p className={`text-sm font-medium leading-relaxed ${
                isSelected ? "text-[var(--accent)]" : "text-[var(--text-secondary)]"
              }`}>
                &ldquo;{suggestion}&rdquo;
              </p>
            </div>
          );
        })}
      </div>

      {/* Custom Message */}
      <div className="space-y-2">
        <label htmlFor="customMessage" className="block text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
          Personalize Message
        </label>
        <textarea
          id="customMessage"
          rows={3}
          value={message}
          onChange={(e) => updateField("message", e.target.value)}
          placeholder="Write your own heartfelt birthday wish..."
          maxLength={500}
          className="input-field resize-none leading-relaxed"
        />
        <div className="flex justify-between text-[11px] text-[var(--text-muted)]">
          <span>Make it personal & memorable 💕</span>
          <span className={message.length > 450 ? "text-amber-500" : ""}>{message.length} / 500</span>
        </div>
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
          <span>Choose Cat & Frame</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </button>
      </div>
    </div>
  );
}
