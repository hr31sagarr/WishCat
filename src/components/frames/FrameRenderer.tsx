"use client";

import React from "react";
import { FrameId } from "@/types/card";
import { PolaroidFrame } from "./PolaroidFrame";
import { NeonGlowFrame } from "./NeonGlowFrame";
import { SparkleFrame } from "./SparkleFrame";
import { FloralFrame } from "./FloralFrame";

interface FrameRendererProps {
  frameId: FrameId;
  photoUrl?: string | null;
  photoUrls?: string[] | null;
  receiverName: string;
  occasion: string;
  children?: React.ReactNode;
}

export function FrameRenderer({
  frameId,
  photoUrl,
  photoUrls,
  receiverName,
  occasion,
  children,
}: FrameRendererProps) {
  switch (frameId) {
    case "polaroid":
      return (
        <PolaroidFrame
          photoUrl={photoUrl}
          photoUrls={photoUrls}
          receiverName={receiverName}
          occasion={occasion}
        >
          {children}
        </PolaroidFrame>
      );
    case "neon":
      return (
        <NeonGlowFrame
          photoUrl={photoUrl}
          photoUrls={photoUrls}
          receiverName={receiverName}
          occasion={occasion}
        >
          {children}
        </NeonGlowFrame>
      );
    case "sparkle":
      return (
        <SparkleFrame
          photoUrl={photoUrl}
          photoUrls={photoUrls}
          receiverName={receiverName}
          occasion={occasion}
        >
          {children}
        </SparkleFrame>
      );
    case "floral":
      return (
        <FloralFrame
          photoUrl={photoUrl}
          photoUrls={photoUrls}
          receiverName={receiverName}
          occasion={occasion}
        >
          {children}
        </FloralFrame>
      );
    default:
      return (
        <PolaroidFrame
          photoUrl={photoUrl}
          photoUrls={photoUrls}
          receiverName={receiverName}
          occasion={occasion}
        >
          {children}
        </PolaroidFrame>
      );
  }
}
