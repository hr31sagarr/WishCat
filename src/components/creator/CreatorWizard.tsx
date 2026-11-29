"use client";

import React, { useState } from "react";
import { CreatorProvider } from "@/context/CreatorContext";
import StepDetails from "./StepDetails";
import StepWish from "./StepWish";
import StepPhotos from "./StepPhotos";
import StepPreview from "./StepPreview";

const STEPS = ["Details", "Message", "Photos", "Preview"];

function WizardInner() {
  const [step, setStep] = useState(0);

  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50 flex items-start justify-center p-4 py-8 sm:py-12">
      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="text-center mb-6">
          <span className="text-4xl">🐱</span>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mt-1">WishCat</h1>
          <p className="text-gray-500 text-sm">Create a personalized card in minutes</p>
        </div>

        {/* Step indicator */}
        <div className="flex items-center justify-center mb-6 gap-1 sm:gap-2">
          {STEPS.map((label, i) => (
            <React.Fragment key={label}>
              <div
                className={`flex items-center justify-center rounded-full text-xs font-bold transition-all ${
                  i < step
                    ? "w-7 h-7 bg-orange-500 text-white"
                    : i === step
                    ? "w-8 h-8 bg-orange-500 text-white shadow-md"
                    : "w-7 h-7 bg-gray-200 text-gray-500"
                }`}
              >
                {i < step ? "✓" : i + 1}
              </div>
              {i < STEPS.length - 1 && (
                <div
                  className={`flex-1 h-0.5 max-w-12 transition-all ${
                    i < step ? "bg-orange-400" : "bg-gray-200"
                  }`}
                />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Step content */}
        <div className="bg-white rounded-3xl shadow-xl p-5 sm:p-8">
          {step === 0 && <StepDetails onNext={next} />}
          {step === 1 && <StepWish onNext={next} onBack={back} />}
          {step === 2 && <StepPhotos onNext={next} onBack={back} />}
          {step === 3 && <StepPreview onBack={back} />}
        </div>
      </div>
    </div>
  );
}

export default function CreatorWizard() {
  return (
    <CreatorProvider>
      <WizardInner />
    </CreatorProvider>
  );
}
