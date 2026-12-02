"use client";

import React, { useState } from "react";
import { Sparkles, Compass, Smile, Heart, Cake } from "lucide-react";
import { Tone, Relation, Occasion } from "@/types/card";

interface BirthdayStoryTimelineProps {
  receiverName: string;
  relation: Relation;
  tone: Tone;
  occasion?: Occasion;
}

export function BirthdayStoryTimeline({
  receiverName,
  relation,
  tone,
  occasion = "birthday",
}: BirthdayStoryTimelineProps) {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  const isAnniversary = occasion === "anniversary";

  // Dynamic storytelling chapters tailored to the tone & relation & occasion
  const chapters = [
    {
      title: isAnniversary ? "Where our story began..." : "Where it all started...",
      badge: "Chapter 1",
      icon: <Compass className="w-4 h-4 text-amber-500" />,
      content: isAnniversary
        ? tone === "roast"
          ? `From our very first date to today, you've somehow put up with me—truly the greatest achievement in modern history!`
          : tone === "emotional"
          ? `Looking back to the day our paths crossed. Bringing love, warmth, and steady comfort into every single season since.`
          : `From day one together, every adventure has been brighter, funnier, and more memorable than the last.`
        : tone === "roast"
        ? `From the moment you entered our lives as a ${relation}, we knew peace and quiet were permanently off the table.`
        : tone === "emotional"
        ? `Thinking back to the day you became such an irreplaceable part of life. You've brought unconditional warmth and light into every room.`
        : `From day one, having you as a ${relation} guaranteed endless laughs, weird late-night ideas, and memories that make us smile every single time.`,
    },
    {
      title: isAnniversary ? "Our funniest memories together..." : "Our funniest moments...",
      badge: "Chapter 2",
      icon: <Smile className="w-4 h-4 text-rose-500" />,
      content: isAnniversary
        ? tone === "roast"
          ? `All the GPS arguments, burnt dinners, and inside jokes where we still laugh until we can't breathe.`
          : tone === "emotional"
          ? `The quiet smiles across crowded rooms, the late-night tea talks, and the comfort of being completely ourselves.`
          : `All those unplanned road trips, late-night grocery runs, and goofy moments that make our bond one of a kind.`
        : tone === "roast"
        ? `Between questionable fashion choices and jokes only you laughed at, you've somehow made being goofy look like an art form.`
        : tone === "emotional"
        ? `All the quiet smiles, unexpected shared giggles in crowded places, and inside jokes that require zero words to understand.`
        : `All those unplanned adventures and times we laughed until our stomachs hurt. Life is undeniably 10x funnier with you around.`,
    },
    {
      title: isAnniversary ? "Why I cherish you every single day..." : "Things I'll always cherish...",
      badge: "Chapter 3",
      icon: <Heart className="w-4 h-4 text-purple-500" />,
      content: isAnniversary
        ? tone === "roast"
          ? `I cherish how you never let age get to us—mainly because we're both in denial together. Here's to forever!`
          : tone === "emotional"
          ? `Your kindness, your embrace, and the unwavering home you create in my heart. Being with you is life's sweetest gift.`
          : `The unwavering support, the team effort, and knowing that with you by my side, anything is possible.`
        : tone === "roast"
        ? `I cherish how you never let age get to you—mostly because you simply pretend time doesn't exist. Keep doing you!`
        : tone === "emotional"
        ? `Your kindness, your strength, and how you show up when it matters most. Having you in our lives is one of life's greatest gifts.`
        : `The loyalty, the warm conversations, and knowing that whatever happens, we've got each other's backs through thick and thin.`,
    },
    {
      title: isAnniversary ? "And today... Celebrating OUR Love!" : "And today... Celebrating YOU!",
      badge: "The Grand Finale",
      icon: isAnniversary ? <Heart className="w-4 h-4 text-rose-500" /> : <Cake className="w-4 h-4 text-amber-500" />,
      content: isAnniversary
        ? `May our bond continue to flourish with deep love, endless laughter, and countless more beautiful tomorrows. Happy Anniversary, ${receiverName}! 🥂💖`
        : `May this year bring you boundless happiness, thrilling milestones, good health, and delicious cake. Have the most wonderful celebration, ${receiverName}! 🎂✨`,
    },
  ];

  return (
    <section className="w-full max-w-xl mx-auto my-12 px-4 select-none" aria-label="Birthday journey timeline">
      <div className="text-center mb-8">
        <span className="text-xs font-black uppercase tracking-widest text-amber-600 dark:text-amber-400">
          The Journey
        </span>
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white mt-1">
          {isAnniversary ? "Cherished Moments Together ❤️" : "Moments That Made Us ❤️"}
        </h3>
        <p className="text-xs text-stone-500 dark:text-stone-400 mt-1 max-w-sm mx-auto">
          {isAnniversary
            ? "A walk through the beautiful memories, laughter, and milestones along the way."
            : "A short walk through the chapters that make your friendship so special."}
        </p>
      </div>

      <div className="relative pl-6 sm:pl-8 space-y-6 before:content-[''] before:absolute before:left-2 sm:before:left-3 before:top-3 before:bottom-3 before:w-0.5 before:bg-gradient-to-b before:from-amber-400 before:via-rose-400 before:to-purple-500">
        {chapters.map((chapter, index) => {
          const isSelected = activeStep === index;
          return (
            <div
              key={chapter.badge}
              onClick={() => setActiveStep(isSelected ? null : index)}
              className={`relative cursor-pointer transition-all duration-300 rounded-2xl p-5 border text-left ${
                isSelected
                  ? "bg-amber-500/10 dark:bg-stone-800/90 border-amber-500/40 shadow-lg scale-[1.01]"
                  : "bg-white/70 dark:bg-stone-900/60 hover:bg-stone-50 dark:hover:bg-stone-850 border-stone-200/80 dark:border-stone-800 shadow-sm"
              }`}
            >
              {/* Timeline Node Icon */}
              <div className="absolute -left-8 sm:-left-9 top-4 w-6 h-6 rounded-full bg-white dark:bg-stone-900 border-2 border-amber-500 flex items-center justify-center shadow-md">
                <div className="w-2 h-2 rounded-full bg-amber-500" />
              </div>

              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
                  {chapter.icon}
                  {chapter.badge}
                </span>
                <span className="text-[10px] font-bold text-stone-400">
                  {isSelected ? "Tap to close" : "Tap to read"}
                </span>
              </div>

              <h4 className="font-serif text-lg font-bold text-stone-900 dark:text-white mb-1.5">
                {chapter.title}
              </h4>

              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed font-sans">
                {chapter.content}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
