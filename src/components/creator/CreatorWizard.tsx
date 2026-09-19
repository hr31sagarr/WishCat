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
    <div className="w-full max-w-lg mx-auto bg-white/70 dark:bg-stone-900/70 backdrop-blur-md rounded-3xl p-5 sm:p-8 border border-stone-200/80 dark:border-stone-800 shadow-xl">
      <StepProgress currentStep={step} onStepClick={setStep} />

      {step === 1 && <StepDetails />}
      {step === 2 && <StepWish />}
      {step === 3 && <StepCustomize />}
      {step === 4 && <StepPreview />}
    </div>
  );
}
