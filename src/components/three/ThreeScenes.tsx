"use client";

import dynamic from "next/dynamic";
import React from "react";

export const DynamicPigeon3D = dynamic(
  () => import("./Pigeon3DScene"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[320px] sm:h-[360px] rounded-3xl bg-[#fff5ef]/70 animate-pulse flex items-center justify-center text-xs font-medium text-[#9e7d77]">
        Calling our little carrier pigeon...
      </div>
    ),
  }
);

export const DynamicEnvelope3D = dynamic(
  () => import("./Envelope3DScene"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[310px] sm:h-[360px] rounded-2xl bg-[#fff6f1] animate-pulse flex items-center justify-center text-xs font-medium text-[#9e7d77]">
        Folding your stationery envelope...
      </div>
    ),
  }
);

export const DynamicCake3D = dynamic(
  () => import("./Cake3DScene"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[320px] rounded-3xl bg-[#fff6f1] animate-pulse flex items-center justify-center text-xs font-medium text-[#9e7d77]">
        Frosting your 3D sprinkle cake...
      </div>
    ),
  }
);
