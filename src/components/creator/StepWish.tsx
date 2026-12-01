"use client";

import React from "react";
import { ArrowLeft, ArrowRight, Heart, Sparkles, Wand2 } from "lucide-react";
import { useCreator } from "@/context/CreatorContext";
import {
  DELIVERY_NOTES,
  HEARTFELT_PROMPTS,
  getWishTemplates,
} from "@/lib/cardTemplates";
import WishCatMascot from "@/components/mascot/WishCatMascot";

interface Props {
  onNext: () => void;
  onBack: () => void;
}

export default function StepWish({ onNext, onBack }: Props) {
  const {
    message,
    setMessage,
    receiverName,
    occasion,
    tone,
    themeColor,
    deliveryNote,
    setDeliveryNote,
  } = useCreator();

  const templates = getWishTemplates(occasion, tone, receiverName);
  const prompts = HEARTFELT_PROMPTS[occasion] ?? HEARTFELT_PROMPTS.general;
  const wordCount = message.trim()
    ? message.trim().split(/\s+/).length
    : 0;

  const appendPrompt = (prompt: string) => {
    const clean = message.trimEnd();
    setMessage(clean ? `${clean}\n\n${prompt} ` : `${prompt} `);
  };

  const placeholders: Record<string, string> = {
    birthday: `Write a cozy, heartfelt birthday letter for ${receiverName || "them"}...`,
    anniversary: `Share a favorite memory and what this journey means to you both...`,
    love: `Pour your heart out — tell them all the little reasons you adore them...`,
    general: `Write your warmest congratulations or thank-you note here...`,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span
            className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em]"
            style={{ color: themeColor }}
          >
            <Heart className="w-3 h-3 fill-current" />
            Step 2 of 4
          </span>
          <h2 className="font-display text-2xl sm:text-3xl text-[#3b2624] mt-1">
            Pour Your Heart Into Words
          </h2>
          <p className="text-[#7c635e] text-sm mt-1">
            Write on warm letter paper, tap a gentle prompt, or start from a note below.
          </p>
        </div>

        <WishCatMascot
          mood="writing"
          themeColor={themeColor}
          size="sm"
          className="hidden sm:inline-flex flex-shrink-0"
        />
      </div>

      {/* Curated Wish Starters */}
      <div>
        <div className="flex items-center gap-1.5 text-xs font-bold text-[#7c635e] mb-2">
          <Wand2 className="w-3.5 h-3.5" style={{ color: themeColor }} />
          <span>Warm Starter Notes ({tone} {occasion})</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {templates.map((tpl) => (
            <button
              key={tpl.title}
              type="button"
              onClick={() => setMessage(tpl.text)}
              className="p-3.5 rounded-2xl border border-[#f1ddd6] bg-[#fffaf6] hover:bg-white hover:border-[#e3c6bc] text-left transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs font-bold text-[#3b2624]">
                  {tpl.title}
                </span>
                <span
                  className="text-[11px] font-bold opacity-85 group-hover:opacity-100"
                  style={{ color: themeColor }}
                >
                  Use note →
                </span>
              </div>
              <p className="text-xs text-[#7c635e] line-clamp-2 leading-relaxed">
                {tpl.text}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Heartfelt Sentence Prompts */}
      <div>
        <div className="flex items-center gap-1.5 text-xs font-bold text-[#7c635e] mb-2">
          <Sparkles className="w-3.5 h-3.5" style={{ color: themeColor }} />
          <span>Add a Personal Touch (tap to insert)</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {prompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => appendPrompt(prompt)}
              className="px-3 py-1.5 rounded-full bg-[#fff5f0] border border-[#f1ddd6] text-xs font-semibold text-[#5a3b37] hover:bg-white hover:border-[#e3c6bc] transition-colors cursor-pointer"
            >
              + {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Cozy Ruled Stationery Letter Area */}
      <div>
        <label className="block text-sm font-bold text-[#3b2624] mb-1.5">
          Your Letter <span style={{ color: themeColor }}>*</span>
        </label>
        <textarea
          value={message}
          maxLength={4000}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={placeholders[occasion] ?? "Write your message here..."}
          rows={8}
          className="w-full px-5 py-3.5 rounded-3xl border border-[#f1ddd6] hover:border-[#e3c6bc] stationery-ruled text-[#3b2624] placeholder:text-[#b49b95] resize-y leading-[32px] text-base transition-colors shadow-2xs"
        />
        <div className="flex items-center justify-between mt-2 text-xs text-[#9e7d77]">
          <span>
            {wordCount > 0
              ? `${wordCount} heartfelt words written`
              : "Every word means so much"}
          </span>
          <span>{message.length} / 4,000 characters</span>
        </div>
      </div>

      {/* Envelope Stamp Label */}
      <div className="rounded-3xl border border-[#f1ddd6] bg-[#fffaf6] p-4 space-y-2.5">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold uppercase tracking-wider text-[#7c635e]">
            Envelope Front Ribbon
          </label>
          <span className="text-xs text-[#9e7d77]">Shown above their name</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {DELIVERY_NOTES.map((note) => (
            <button
              key={note}
              type="button"
              onClick={() => setDeliveryNote(note)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                deliveryNote === note
                  ? "text-white shadow-2xs"
                  : "bg-white border border-[#f1ddd6] text-[#5a3b37] hover:border-[#e3c6bc]"
              }`}
              style={
                deliveryNote === note ? { backgroundColor: themeColor } : {}
              }
            >
              {note}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-3 pt-1">
        <button
          type="button"
          onClick={onBack}
          className="px-5 py-3.5 rounded-2xl border border-[#f1ddd6] text-[#5a3b37] font-bold hover:bg-[#fff2ed] transition-colors btn-press cursor-pointer inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={!message.trim()}
          className="flex-1 py-3.5 px-6 rounded-2xl text-white font-bold transition-all hover:opacity-95 btn-press disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer inline-flex items-center justify-center gap-2 shadow-sm"
          style={{ backgroundColor: themeColor }}
        >
          <span>Continue to Polaroid Memories</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
