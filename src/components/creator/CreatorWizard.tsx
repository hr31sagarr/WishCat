"use client";

import React from "react";
import { useCreator } from "@/context/CreatorContext";
import { StepProgress } from "./StepProgress";
import { StepDetails } from "./StepDetails";
import { StepWish } from "./StepWish";
import { StepCustomize } from "./StepCustomize";
import { StepPreview } from "./StepPreview";

export function CreatorWizard() {
  const { step, setStep } = useCreator();

  return (
    <div className="w-full max-w-xl mx-auto">
      {/* Progress — sits above the card */}
      <StepProgress currentStep={step} onStepClick={setStep} />

      {/* Wizard card */}
      <div className="bg-[var(--surface)] border border-[var(--border)] rounded-3xl p-6 sm:p-8 shadow-[var(--shadow-card)]">
        {step === 1 && <StepDetails />}
        {step === 2 && <StepWish />}
        {step === 3 && <StepCustomize />}
        {step === 4 && <StepPreview />}
      </div>
    </div>
  );
}
