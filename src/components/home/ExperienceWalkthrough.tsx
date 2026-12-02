"use client";

import React from "react";
import { Clock, Gift, Flame, BookOpen, Camera, Sparkles } from "lucide-react";

const ACTS = [
  {
    step: "01",
    badge: "12:00 AM",
    title: "The Midnight Arrival",
    description:
      "A WhatsApp link arrives right as their special day begins. The card counts down to the exact second, keeping the surprise locked until midnight.",
    icon: Clock,
    accent: "rose",
    emoji: "🌙",
  },
  {
    step: "02",
    badge: "The Reveal",
    title: "Breaking the Wax Seal",
    description:
      "They tap the golden wax medallion. The envelope splits open with smooth physics, acoustic chimes ring out, and celebration confetti bursts across the screen.",
    icon: Gift,
    accent: "amber",
    emoji: "🔓",
  },
  {
    step: "03",
    badge: "Interactive",
    title: "Blowing Out the Candles",
    description:
      "A tiered birthday cake appears with flickering flame animations. They make a silent wish and tap or blow to extinguish the candles with rising smoke.",
    icon: Flame,
    accent: "orange",
    emoji: "🎂",
  },
  {
    step: "04",
    badge: "Heartfelt",
    title: "The Feline Messenger",
    description:
      "Your customized birthday words unfold in elegant serif typography, alongside playful feline meows and genuine expressions of love.",
    icon: BookOpen,
    accent: "purple",
    emoji: "💌",
  },
  {
    step: "05",
    badge: "Memories",
    title: "The Polaroid Vault",
    description:
      "Shared moments displayed in an elegant masonry gallery, with a full-screen lightbox viewer to zoom into cherished times.",
    icon: Camera,
    accent: "pink",
    emoji: "📸",
  },
];

const ACCENT_CLASSES: Record<string, { bg: string; border: string; text: string; badge: string }> = {
  rose: {
    bg: "bg-rose-50 dark:bg-rose-500/10",
    border: "border-rose-200 dark:border-rose-500/25",
    text: "text-rose-500 dark:text-rose-400",
    badge: "bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-300 border-rose-200 dark:border-rose-500/30",
  },
  amber: {
    bg: "bg-amber-50 dark:bg-amber-500/10",
    border: "border-amber-200 dark:border-amber-500/25",
    text: "text-amber-500 dark:text-amber-400",
    badge: "bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-500/30",
  },
  orange: {
    bg: "bg-orange-50 dark:bg-orange-500/10",
    border: "border-orange-200 dark:border-orange-500/25",
    text: "text-orange-500 dark:text-orange-400",
    badge: "bg-orange-50 dark:bg-orange-500/15 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-500/30",
  },
  purple: {
    bg: "bg-purple-50 dark:bg-purple-500/10",
    border: "border-purple-200 dark:border-purple-500/25",
    text: "text-purple-500 dark:text-purple-400",
    badge: "bg-purple-50 dark:bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-500/30",
  },
  pink: {
    bg: "bg-pink-50 dark:bg-pink-500/10",
    border: "border-pink-200 dark:border-pink-500/25",
    text: "text-pink-500 dark:text-pink-400",
    badge: "bg-pink-50 dark:bg-pink-500/15 text-pink-700 dark:text-pink-300 border-pink-200 dark:border-pink-500/30",
  },
};

export function ExperienceWalkthrough() {
  return (
    <section className="w-full" aria-label="Experience Walkthrough">
      {/* Section Header */}
      <div className="text-center mb-12">
        <div className="pill shimmer-badge pill-accent inline-flex mb-4 shadow-sm">
          <Sparkles className="w-3 h-3" />
          <span>The Recipient&apos;s Journey</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--text-primary)] tracking-tight mb-4">
          How the <span className="loving-gradient-text">Magic</span> Unfolds
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md mx-auto leading-relaxed">
          Not just another digital card — a complete, choreographed storytelling
          experience that makes them feel truly cherished.
        </p>
      </div>

      {/* Acts Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {ACTS.map((act, idx) => {
          const cl = ACCENT_CLASSES[act.accent];
          const IconComponent = act.icon;
          return (
            <div
              key={idx}
              className="group relative bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-5 flex flex-col gap-4 transition-all duration-300 hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-1"
            >
              {/* Step number + badge row */}
              <div className="flex items-center justify-between">
                <span className="font-serif text-3xl font-bold text-[var(--border)] group-hover:text-[var(--text-muted)] transition-colors">
                  {act.step}
                </span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${cl.badge}`}>
                  {act.badge}
                </span>
              </div>

              {/* Icon + Emoji */}
              <div className="flex items-center gap-3">
                <div className={`w-11 h-11 rounded-xl ${cl.bg} ${cl.border} border flex items-center justify-center shrink-0`}>
                  <IconComponent className={`w-5 h-5 ${cl.text}`} />
                </div>
                <span className="text-2xl">{act.emoji}</span>
              </div>

              {/* Content */}
              <div>
                <h3 className="font-serif font-bold text-base text-[var(--text-primary)] mb-1.5 leading-tight">
                  {act.title}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {act.description}
                </p>
              </div>

              {/* Subtle connector line for desktop */}
              {idx < ACTS.length - 1 && (
                <div className="hidden lg:block absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-0.5 bg-gradient-to-r from-[var(--border)] to-transparent z-10" />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
