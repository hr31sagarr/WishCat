"use client";

import React from "react";
import { BirthdayProvider } from "@/context/BirthdayContext";

export default function Providers({ children }: { children: React.ReactNode }) {
  return <BirthdayProvider>{children}</BirthdayProvider>;
}
