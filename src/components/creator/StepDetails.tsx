"use client";

import React from "react";
import { useCreator } from "@/context/CreatorContext";
import { RELATIONS, TONES } from "@/lib/constants";
import { Relation, Tone } from "@/types/card";
import { ArrowRight, Calendar, User } from "lucide-react";

export function StepDetails() {
  const {
    occasion,
    receiverName,
    ageOrYears,
    birthdayDate,
    relation,
    tone,
    updateField,
    nextStep,
    errorMessage,
  } = useCreator();

  const isBirthday = occasion === "birthday";

  return (
    <div className="space-y-6 animate-[fadeIn_0.25s_ease-out]">
      {/* Step heading */}
      <div className="text-center pb-2">
        <div className="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-500/30 flex items-center justify-center mx-auto mb-3">
          <User className="w-6 h-6 text-rose-500 dark:text-rose-400" />
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
          Who is this for?
        </h2>
        <p className="text-sm text-[var(--text-muted)] mt-1">
          Tell us about the lucky person getting this memorable surprise!
        </p>
      </div>

      {/* Error */}
      {errorMessage && (
        <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 text-rose-700 dark:text-rose-300 text-sm font-medium text-center">
          {errorMessage}
        </div>
      )}

      {/* Receiver Name */}
      <div className="space-y-2">
        <label htmlFor="receiverName" className="block text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
          Recipient&apos;s Name <span className="text-rose-500">*</span>
        </label>
        <input
          id="receiverName"
          type="text"
          value={receiverName}
          onChange={(e) => updateField("receiverName", e.target.value)}
          placeholder="e.g. Maya, Jordan, Grandma Lucy..."
          maxLength={60}
          className="input-field"
        />
      </div>

      {/* Birthday Date */}
      {isBirthday && (
        <div className="space-y-2 p-4 rounded-2xl bg-amber-50 dark:bg-amber-500/8 border border-amber-200 dark:border-amber-500/25">
          <div className="flex items-center gap-2 mb-1">
            <Calendar className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <label htmlFor="birthdayDate" className="block text-xs font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">
              When is their Birthday?{" "}
              <span className="text-[10px] text-amber-600 dark:text-amber-500 font-normal normal-case">(midnight lock 🕛)</span>
            </label>
          </div>
          <input
            id="birthdayDate"
            type="date"
            value={birthdayDate || ""}
            onChange={(e) => updateField("birthdayDate", e.target.value || null)}
            className="input-field bg-amber-50/80 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/30 text-sm font-semibold"
          />
          <p className="text-xs text-amber-700/80 dark:text-amber-400/80 flex items-center gap-1.5 pt-0.5">
            ⏰ The card locks until 12:00 AM midnight when their special day officially begins!
          </p>
        </div>
      )}

      {/* Age or Years */}
      <div className="space-y-2">
        <label htmlFor="ageOrYears" className="block text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
          {isBirthday ? "Turning Age" : "Years Celebrated"}{" "}
          <span className="text-[10px] font-normal normal-case text-[var(--text-muted)]">(optional)</span>
        </label>
        <input
          id="ageOrYears"
          type="number"
          min={1}
          max={120}
          value={ageOrYears ?? ""}
          onChange={(e) =>
            updateField("ageOrYears", e.target.value ? parseInt(e.target.value, 10) : null)
          }
          placeholder={isBirthday ? "e.g. 25" : "e.g. 5"}
          className="input-field"
        />
      </div>

      {/* Relation Chips */}
      <div className="space-y-2">
        <label className="block text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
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
                className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer text-center selection-chip ${
                  isSelected ? "active" : ""
                }`}
              >
                {rel.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tone */}
      <div className="space-y-2">
        <label className="block text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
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
                className={`p-3.5 rounded-xl border-2 transition-all cursor-pointer flex flex-col items-center text-center gap-1.5 selection-chip ${
                  isSelected ? "active" : ""
                }`}
              >
                <span className="text-2xl">{t.emoji}</span>
                <span className="text-xs font-bold">{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Next */}
      <div className="pt-2">
        <button
          type="button"
          onClick={() => nextStep()}
          className="btn-primary w-full text-base py-4"
        >
          <span>Choose Wish Message</span>
          <ArrowRight className="w-5 h-5 shrink-0" />
        </button>
      </div>
    </div>
  );
}
