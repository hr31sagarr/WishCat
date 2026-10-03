"use client";

import React from "react";
import { Check } from "lucide-react";

interface StepProgressProps {
  currentStep: number;
  totalSteps?: number;
  onStepClick?: (step: number) => void;
}

const STEP_LABELS = [
  "Details",
  "Wish",
  "Cat & Frame",
  "Preview",
];

export function StepProgress({ currentStep, onStepClick }: StepProgressProps) {
  return (
    <div className="w-full max-w-md mx-auto mb-8 px-2">
      <div className="flex items-center justify-between relative">
        {/* Background connector line */}
        <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 h-0.5 bg-[#29163e] z-0" />
        {/* Active connector line */}
        <div
          className="absolute top-1/2 left-0 -translate-y-1/2 h-0.5 bg-gradient-to-r from-rose-500 via-pink-400 to-amber-300 transition-all duration-300 z-0"
          style={{ width: `${((currentStep - 1) / 3) * 100}%` }}
        />

        {STEP_LABELS.map((label, idx) => {
          const stepNum = idx + 1;
          const isDone = stepNum < currentStep;
          const isActive = stepNum === currentStep;

          return (
            <div key={label} className="flex flex-col items-center relative z-10">
              <button
                type="button"
                onClick={() => isDone && onStepClick?.(stepNum)}
                disabled={!isDone}
                aria-label={`Step ${stepNum}: ${label}`}
                className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-all duration-200 ${
                  isDone
                    ? "bg-gradient-to-r from-rose-500 to-pink-500 text-white cursor-pointer hover:scale-105 shadow-md shadow-rose-500/35"
                    : isActive
                    ? "bg-gradient-to-r from-rose-500 via-pink-400 to-amber-300 text-white ring-4 ring-pink-500/25 shadow-lg scale-110"
                    : "bg-[#140b24] text-pink-300/40 border border-pink-500/25"
                }`}
              >
                {isDone ? <Check className="w-4 h-4 stroke-[3]" /> : stepNum}
              </button>
              <span
                className={`text-[10px] sm:text-xs font-semibold mt-2 transition-colors ${
                  isActive
                    ? "text-pink-200"
                    : isDone
                    ? "text-pink-300/80"
                    : "text-pink-300/40"
                }`}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
