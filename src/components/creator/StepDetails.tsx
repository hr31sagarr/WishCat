"use client";

import React from "react";
import { useCreator } from "@/context/CreatorContext";
import { RELATIONS, TONES } from "@/lib/constants";
import { Relation, Tone } from "@/types/card";
import { ArrowRight } from "lucide-react";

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
      <div className="text-center">
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
          Who is this for?
        </h2>
        <p className="text-xs sm:text-sm text-pink-200/80 mt-1">
          Tell us about the lucky person getting this memorable surprise!
        </p>
      </div>

      {errorMessage && (
        <div className="p-3.5 rounded-2xl bg-rose-500/15 border border-rose-500/40 text-rose-200 text-xs sm:text-sm font-semibold text-center">
          {errorMessage}
        </div>
      )}

      {/* Receiver Name */}
      <div className="space-y-2">
        <label
          htmlFor="receiverName"
          className="block text-xs font-bold uppercase tracking-wider text-pink-300"
        >
          Recipient&apos;s Name <span className="text-rose-400">*</span>
        </label>
        <input
          id="receiverName"
          type="text"
          value={receiverName}
          onChange={(e) => updateField("receiverName", e.target.value)}
          placeholder="e.g. Maya, Jordan, Grandma Lucy..."
          maxLength={60}
          className="w-full px-4 py-3.5 rounded-2xl bg-[#140b24] border-2 border-pink-500/30 focus:border-pink-300 focus:outline-none text-base text-white placeholder-pink-300/40 transition-all shadow-inner font-medium"
        />
      </div>

      {/* When is their Birthday? (Live countdown feature) */}
      {isBirthday && (
        <div className="space-y-2 p-4.5 rounded-2xl bg-gradient-to-r from-rose-500/15 via-pink-500/10 to-purple-500/15 border-2 border-pink-400/40 shadow-sm">
          <div className="flex items-center justify-between">
            <label
              htmlFor="birthdayDate"
              className="block text-xs font-bold uppercase tracking-wider text-pink-200"
            >
              When is their Birthday? <span className="text-xs text-amber-300 font-normal lowercase">(midnight lock 🕛)</span>
            </label>
          </div>
          <input
            id="birthdayDate"
            type="date"
            value={birthdayDate || ""}
            onChange={(e) => updateField("birthdayDate", e.target.value || null)}
            className="w-full px-4 py-3 rounded-xl bg-[#0f071c] border border-pink-500/35 focus:border-pink-300 focus:outline-none text-sm text-white font-semibold cursor-pointer shadow-inner"
          />
          <p className="text-[11px] text-pink-200/80 flex items-center gap-1.5 pt-1">
            <span>⏰</span> The card locks until 12:00 AM midnight when their special day officially begins!
          </p>
        </div>
      )}

      {/* Age or Years Together */}
      <div className="space-y-2">
        <label
          htmlFor="ageOrYears"
          className="block text-xs font-bold uppercase tracking-wider text-pink-300"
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
          className="w-full px-4 py-3.5 rounded-2xl bg-[#140b24] border-2 border-pink-500/30 focus:border-pink-300 focus:outline-none text-base text-white placeholder-pink-300/40 transition-all shadow-inner font-medium"
        />
      </div>

      {/* Relation Chips */}
      <div className="space-y-2">
        <label className="block text-xs font-bold uppercase tracking-wider text-pink-300">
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
                className={`px-3 py-2.5 rounded-2xl text-xs sm:text-sm font-bold border-2 transition-all cursor-pointer text-center ${
                  isSelected
                    ? "bg-gradient-to-r from-rose-500 to-pink-500 text-white border-pink-300 shadow-md shadow-rose-500/35 scale-[1.02]"
                    : "bg-[#140b24] border-pink-500/25 text-pink-200/80 hover:border-pink-400/50"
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
        <label className="block text-xs font-bold uppercase tracking-wider text-pink-300">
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
                className={`p-3.5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col items-center text-center ${
                  isSelected
                    ? "bg-gradient-to-b from-rose-500/25 to-pink-500/25 border-pink-400 text-white shadow-lg shadow-rose-500/20 scale-[1.03]"
                    : "bg-[#140b24] border-pink-500/20 text-pink-200/70 hover:border-pink-400/40"
                }`}
              >
                <span className="text-2xl sm:text-3xl mb-1">{t.emoji}</span>
                <span className="text-xs font-bold">{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Next button */}
      <div className="pt-4">
        <button
          type="button"
          onClick={() => nextStep()}
          className="w-full flex items-center justify-center gap-2.5 py-4 px-6 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 text-white font-bold text-base shadow-2xl shadow-rose-500/35 hover:scale-[1.02] active:scale-98 transition-all cursor-pointer"
        >
          <span>Choose Wish Message</span>
          <ArrowRight className="w-5 h-5 text-white" />
        </button>
      </div>
    </div>
  );
}
