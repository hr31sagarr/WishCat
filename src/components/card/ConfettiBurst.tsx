"use client";

import { useEffect, useCallback } from "react";
import confetti from "canvas-confetti";
import { Occasion } from "@/types/card";

interface ConfettiProps {
  occasion: Occasion;
  triggerKey?: string | number;
}
// this are new changes
export function ConfettiBurst({ occasion, triggerKey }: ConfettiProps) {
  const fireParticles = useCallback(() => {
    // Check prefers-reduced-motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    if (occasion === "anniversary") {
      // Hearts and rose confetti
      const count = 35;
      const defaults = {
        origin: { y: 0.7 },
        colors: ["#ec4899", "#f43f5e", "#fda4af", "#e11d48"],
      };

      confetti({
        ...defaults,
        particleCount: Math.floor(count * 0.6),
        spread: 60,
        shapes: ["circle"],
      });

      confetti({
        ...defaults,
        particleCount: Math.floor(count * 0.4),
        spread: 100,
        scalar: 1.2,
      });
    } else {
      // Birthday party confetti cannon
      confetti({
        particleCount: 50,
        spread: 70,
        origin: { y: 0.65 },
        colors: ["#f59e0b", "#ec4899", "#3b82f6", "#10b981", "#8b5cf6"],
      });
    }
  }, [occasion]);

  useEffect(() => {
    fireParticles();
  }, [fireParticles, triggerKey]);

  return null;
}
