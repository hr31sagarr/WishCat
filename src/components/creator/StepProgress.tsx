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
    <div className="w-full max-w-md mx-auto mb-6 px-2">
      <div className="flex items-center justify-between relative">
        {/* Background connector line */}
        <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 h-1 bg-stone-200 dark:bg-stone-800 -z-0" />
        {/* Active connector line */}
        <div
          className="absolute top-1/2 left-0 -translate-y-1/2 h-1 bg-gradient-to-r from-orange-500 to-amber-500 transition-all duration-300 -z-0"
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
                    ? "bg-amber-500 text-white cursor-pointer hover:scale-105 shadow-md shadow-amber-500/20"
                    : isActive
                    ? "bg-orange-500 text-white ring-4 ring-orange-500/25 shadow-md scale-110"
                    : "bg-white dark:bg-stone-800 text-stone-400 dark:text-stone-500 border-2 border-stone-200 dark:border-stone-700"
                }`}
              >
                {isDone ? <Check className="w-4 h-4 stroke-[3]" /> : stepNum}
              </button>
              <span
                className={`text-[10px] sm:text-xs font-semibold mt-1.5 transition-colors ${
                  isActive
                    ? "text-orange-600 dark:text-orange-400"
                    : isDone
                    ? "text-stone-700 dark:text-stone-300"
                    : "text-stone-400 dark:text-stone-500"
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
