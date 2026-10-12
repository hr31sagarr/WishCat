"use client";

import React from "react";
import { Check } from "lucide-react";

interface StepProgressProps {
  currentStep: number;
  totalSteps?: number;
  onStepClick?: (step: number) => void;
}

const STEP_LABELS = ["Details", "Wish", "Cat & Frame", "Preview"];

export function StepProgress({ currentStep, onStepClick }: StepProgressProps) {
  const total = STEP_LABELS.length;
  const progressPct = ((currentStep - 1) / (total - 1)) * 100;

  return (
    <div className="w-full max-w-lg mx-auto mb-6 px-2">
      {/* Step labels row */}
      <div className="flex items-start justify-between mb-3">
        {STEP_LABELS.map((label, idx) => {
          const stepNum = idx + 1;
          const isDone = stepNum < currentStep;
          const isActive = stepNum === currentStep;

          return (
            <div key={label} className="flex flex-col items-center" style={{ width: `${100 / total}%` }}>
              <button
                type="button"
                onClick={() => isDone && onStepClick?.(stepNum)}
                disabled={!isDone}
                aria-label={`Step ${stepNum}: ${label}`}
                aria-current={isActive ? "step" : undefined}
                className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-all duration-300 mb-1.5 ${
                  isDone
                    ? "bg-gradient-to-r from-rose-500 to-pink-500 text-white cursor-pointer hover:scale-110 shadow-md shadow-rose-500/30"
                    : isActive
                    ? "bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 text-white ring-4 ring-rose-500/20 shadow-lg shadow-rose-500/30 scale-110"
                    : "bg-[var(--surface)] border-2 border-[var(--border)] text-[var(--text-muted)]"
                }`}
              >
                {isDone ? <Check className="w-4 h-4 stroke-[3]" /> : stepNum}
              </button>
              <span
                className={`text-[10px] sm:text-[11px] font-semibold text-center leading-tight transition-colors ${
                  isActive
                    ? "text-[var(--accent)]"
                    : isDone
                    ? "text-[var(--text-secondary)]"
                    : "text-[var(--text-muted)]"
                }`}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Unified progress track */}
      <div className="progress-track mx-4">
        <div className="progress-fill" style={{ width: `${progressPct}%` }} />
      </div>
    </div>
  );
}
