"use client";

import React from "react";
import { Clock, Gift, Flame, BookOpen, Camera, Sparkles } from "lucide-react";

const ACTS = [
  {
    step: "Act I",
    badge: "00:00:00 AM",
    title: "The Midnight Arrival",
    description:
      "A WhatsApp link arrives right as their special day begins. The card counts down to the exact second, keeping the surprise locked until midnight.",
    icon: Clock,
    color: "from-amber-500/20 to-amber-600/10",
  },
  {
    step: "Act II",
    badge: "The Reveal",
    title: "Breaking the Wax Seal",
    description:
      "They tap the golden wax medallion. The envelope splits open with smooth physics, acoustic chimes ring out, and celebration confetti bursts across the screen.",
    icon: Gift,
    color: "from-rose-500/20 to-rose-600/10",
  },
  {
    step: "Act III",
    badge: "Interactive",
    title: "Blowing Out the Candles",
    description:
      "A tiered birthday cake appears with flickering flame animations. They make a silent wish and tap or blow to extinguish the candles with rising smoke.",
    icon: Flame,
    color: "from-amber-400/20 to-orange-500/10",
  },
  {
    step: "Act IV",
    badge: "Heartfelt",
    title: "The Feline Messenger's Letter",
    description:
      "Your customized birthday words unfold in elegant serif typography, alongside playful feline meows and genuine expressions of love.",
    icon: BookOpen,
    color: "from-purple-500/20 to-indigo-500/10",
  },
  {
    step: "Act V",
    badge: "Memories",
    title: "The Polaroid Vault",
    description:
      "Shared moments and favorite photos displayed in an elegant masonry gallery, with a full-screen lightbox viewer to zoom into cherished times.",
    icon: Camera,
    color: "from-rose-400/20 to-pink-500/10",
  },
];

export function ExperienceWalkthrough() {
  return (
    <section className="w-full max-w-5xl mx-auto my-16 px-4" aria-label="Experience Walkthrough">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-rose-500/20 via-pink-500/20 to-amber-500/20 border border-pink-400/35 text-pink-200 text-xs font-bold uppercase tracking-wider mb-2 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-pink-300" />
          <span>The Recipient&apos;s Journey</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
          How the <span className="loving-gradient-text">Magic</span> Unfolds
        </h2>
        <p className="text-xs sm:text-sm text-pink-100/80 mt-1.5 max-w-md mx-auto">
          Not just another digital card. A complete, choreographed storytelling experience that makes them feel truly cherished.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {ACTS.map((act, idx) => {
          const IconComponent = act.icon;
          return (
            <div
              key={idx}
              className="relative rounded-2xl bg-gradient-to-b from-[#1c1033]/95 via-[#130a26]/95 to-[#0b0517]/95 border-2 border-pink-500/25 p-5 flex flex-col justify-between transition-all duration-300 hover:border-pink-400 hover:shadow-[0_0_30px_rgba(244,63,94,0.3)] hover:-translate-y-1.5 shadow-xl"
            >
              {/* Header Badges */}
              <div>
                <div className="flex items-center justify-between mb-3 text-[11px]">
                  <span className="font-serif font-bold text-pink-300">{act.step}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-pink-500/15 text-pink-200 font-mono text-[10px] border border-pink-500/30 font-semibold">
                    {act.badge}
                  </span>
                </div>

                {/* Icon Circle */}
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-rose-500/25 to-pink-500/10 border border-pink-400/35 flex items-center justify-center mb-3 shadow-inner">
                  <IconComponent className="w-5 h-5 text-pink-200" />
                </div>

                <h3 className="font-serif font-bold text-base text-white mb-1.5">
                  {act.title}
                </h3>
                <p className="text-xs text-pink-100/80 font-light leading-relaxed">
                  {act.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
