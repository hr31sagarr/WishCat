"use client";

import React, { useEffect, useState } from "react";
import { getCountdownParts } from "@/lib/countdown";

interface CountdownClockProps {
  targetDate: Date;
  accentColor?: string;
  variant?: "hero" | "compact";
  onComplete?: () => void;
}

/**
 * Live 1-second ticking countdown timer supporting full spatial Hero flip digits
 * and compact inline badge styles.
 */
export default function CountdownClock({
  targetDate,
  accentColor = "#EB6F82",
  variant = "hero",
  onComplete,
}: CountdownClockProps) {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      const current = new Date();
      setNow(current);
      if (current.getTime() >= targetDate.getTime() && onComplete) {
        onComplete();
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate, onComplete]);

  const parts = getCountdownParts(targetDate, now);

  if (variant === "compact") {
    if (parts.isReached) {
      return (
        <span
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-white shadow-xs"
          style={{ backgroundColor: accentColor }}
        >
          🎉 Celebration Time!
        </span>
      );
    }
    return (
      <span
        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border bg-white/90"
        style={{ borderColor: `${accentColor}40`, color: accentColor }}
      >
        <span>
          {String(parts.days).padStart(2, "0")}d :{" "}
          {String(parts.hours).padStart(2, "0")}h :{" "}
          {String(parts.minutes).padStart(2, "0")}m :{" "}
          {String(parts.seconds).padStart(2, "0")}s
        </span>
      </span>
    );
  }

  const units = [
    { label: "Days", value: parts.days },
    { label: "Hours", value: parts.hours },
    { label: "Minutes", value: parts.minutes },
    { label: "Seconds", value: parts.seconds },
  ];

  return (
    <div className="grid grid-cols-4 gap-2.5 sm:gap-4 max-w-md mx-auto">
      {units.map((unit) => (
        <div
          key={unit.label}
          className="relative rounded-3xl bg-white/95 backdrop-blur-md border border-[#f1ddd6] p-3 sm:p-4 text-center card-cuddle overflow-hidden"
        >
          <div
            className="absolute inset-x-0 top-0 h-1.5"
            style={{ backgroundColor: accentColor }}
          />
          <span className="font-display text-2xl sm:text-4xl text-[#3b2624] tabular-nums block leading-none mt-1.5">
            {String(unit.value).padStart(2, "0")}
          </span>
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#9e7d77] mt-1.5 block">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}
