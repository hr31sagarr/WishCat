"use client";

import React from "react";
import { Star, Heart } from "lucide-react";

const TESTIMONIALS = [
  {
    quote:
      "My best friend called me in tears at 12:02 AM. She couldn't believe the candles actually extinguished with smoke when she tapped the cake!",
    author: "Chloe M.",
    relation: "Sent to her college best friend",
    stars: 5,
  },
  {
    quote:
      "Hands down 100x better than a generic WhatsApp message. The cat animations made our whole family group chat laugh and re-share the link.",
    author: "David R.",
    relation: "Sent for his mom's 60th birthday",
    stars: 5,
  },
  {
    quote:
      "I locked it to 12:00 AM midnight. Watching the live countdown tick down together over FaceTime was the best kickoff to her birthday!",
    author: "Priya S.",
    relation: "Sent to her partner across timezones",
    stars: 5,
  },
];

export function TestimonialsWall() {
  return (
    <section className="w-full max-w-4xl mx-auto my-14 px-4" aria-label="Customer Testimonials">
      <div className="text-center mb-8">
        <span className="text-xs uppercase tracking-widest text-pink-300 font-bold">
          Memories That Stay Forever 💕
        </span>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white mt-1">
          Moments Made at <span className="loving-gradient-text">Midnight</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {TESTIMONIALS.map((t, idx) => (
          <div
            key={idx}
            className="p-5.5 rounded-2xl bg-gradient-to-br from-[#1d1033]/90 to-[#120822]/90 border border-pink-500/25 shadow-xl flex flex-col justify-between transition-all duration-300 hover:border-pink-400/50 hover:shadow-[0_0_30px_rgba(244,63,94,0.2)]"
          >
            <div>
              <div className="flex items-center gap-1 text-amber-300 mb-3">
                {[...Array(t.stars)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                ))}
              </div>
              <p className="text-xs sm:text-sm text-pink-100 font-light italic leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-pink-500/15 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-white">{t.author}</p>
                <p className="text-[10px] text-pink-300/70">{t.relation}</p>
              </div>
              <Heart className="w-4 h-4 text-rose-400 fill-rose-400 animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
