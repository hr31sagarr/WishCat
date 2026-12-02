"use client";

import React from "react";
import { Star, Heart, Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    quote:
      "My best friend called me in tears at 12:02 AM. She couldn't believe the candles actually extinguished with smoke when she tapped the cake!",
    author: "Chloe M.",
    relation: "Sent to her college best friend",
    stars: 5,
    avatar: "💗",
  },
  {
    quote:
      "Hands down 100x better than a generic WhatsApp message. The cat animations made our whole family group chat laugh and re-share the link.",
    author: "David R.",
    relation: "Sent for his mom's 60th birthday",
    stars: 5,
    avatar: "🎉",
  },
  {
    quote:
      "I locked it to 12:00 AM midnight. Watching the live countdown tick down together over FaceTime was the best kickoff to her birthday!",
    author: "Priya S.",
    relation: "Sent to her partner across timezones",
    stars: 5,
    avatar: "✨",
  },
];

export function TestimonialsWall() {
  return (
    <section className="w-full" aria-label="Customer Testimonials">
      {/* Section Header */}
      <div className="text-center mb-12">
        <span className="pill pill-gold inline-flex mb-4 shadow-sm">
          <Heart className="w-3 h-3 fill-current" />
          <span>Memories That Stay Forever</span>
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--text-primary)] tracking-tight mb-4">
          Moments Made at <span className="loving-gradient-text">Midnight</span>
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-sm mx-auto leading-relaxed">
          Real reactions from people who made someone&apos;s birthday unforgettable.
        </p>
      </div>

      {/* Testimonials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {TESTIMONIALS.map((t, idx) => (
          <div
            key={idx}
            className="group relative bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-1"
          >
            {/* Large quote mark */}
            <Quote className="w-8 h-8 text-[var(--border)] group-hover:text-rose-200 dark:group-hover:text-rose-900/50 transition-colors mb-4 shrink-0" />

            {/* Stars */}
            <div className="flex items-center gap-0.5 mb-3">
              {[...Array(t.stars)].map((_, i) => (
                <Star
                  key={i}
                  className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                />
              ))}
            </div>

            {/* Quote */}
            <p className="text-sm text-[var(--text-secondary)] font-light italic leading-relaxed flex-1">
              &ldquo;{t.quote}&rdquo;
            </p>

            {/* Author */}
            <div className="mt-5 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-rose-100 to-pink-100 dark:from-rose-500/20 dark:to-pink-500/20 border border-rose-200 dark:border-rose-500/30 flex items-center justify-center text-base shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-bold text-[var(--text-primary)] leading-none">{t.author}</p>
                  <p className="text-[11px] text-[var(--text-muted)] mt-0.5">{t.relation}</p>
                </div>
              </div>
              <Heart className="w-4 h-4 text-rose-400 fill-rose-400 opacity-0 group-hover:opacity-100 transition-opacity animate-pulse shrink-0" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
