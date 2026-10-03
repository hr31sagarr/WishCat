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
    <div className="w-full max-w-xl mx-auto bg-gradient-to-b from-[#1c1132]/95 via-[#130a26]/95 to-[#0b0518]/95 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border-2 border-pink-500/30 shadow-[0_0_50px_rgba(244,63,94,0.22)] relative">
      <StepProgress currentStep={step} onStepClick={setStep} />

      {step === 1 && <StepDetails />}
      {step === 2 && <StepWish />}
      {step === 3 && <StepCustomize />}
      {step === 4 && <StepPreview />}
    </div>
  );
}
