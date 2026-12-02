"use client";

import React from "react";
import { CatId } from "@/types/card";
import { JudgingCat } from "./JudgingCat";
import { PartyCat } from "./PartyCat";
import { SleepyCat } from "./SleepyCat";

interface CatRendererProps {
  catId: CatId;
  className?: string;
  isAnimated?: boolean;
  interactive?: boolean;
}

export function CatRenderer({
  catId,
  className = "w-48 h-48",
  isAnimated = true,
  interactive = true,
}: CatRendererProps) {
  switch (catId) {
    case "judging":
      return <JudgingCat className={className} isAnimated={isAnimated} interactive={interactive} />;
    case "party":
      return <PartyCat className={className} isAnimated={isAnimated} interactive={interactive} />;
    case "sleepy":
      return <SleepyCat className={className} isAnimated={isAnimated} interactive={interactive} />;
    default:
      return <PartyCat className={className} isAnimated={isAnimated} interactive={interactive} />;
  }
}
