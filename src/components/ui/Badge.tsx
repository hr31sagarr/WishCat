"use client";

import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "accent" | "success";
  className?: string;
}

export function Badge({ children, variant = "primary", className = "" }: BadgeProps) {
  const styles = {
    primary: "bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-200 border-amber-200 dark:border-amber-800",
    secondary: "bg-stone-100 text-stone-700 dark:bg-stone-800 dark:text-stone-300 border-stone-200 dark:border-stone-700",
    accent: "bg-pink-100 text-pink-900 dark:bg-pink-950/60 dark:text-pink-200 border-pink-200 dark:border-pink-800",
    success: "bg-emerald-100 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200 border-emerald-200 dark:border-emerald-800",
  }[variant];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border ${styles} ${className}`}
    >
      {children}
    </span>
  );
}
