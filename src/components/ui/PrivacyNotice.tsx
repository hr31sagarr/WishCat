import React from "react";
import { ShieldCheck, Clock } from "lucide-react";

export function PrivacyNotice({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-start gap-2.5 p-3.5 bg-amber-50 dark:bg-amber-500/8 border border-amber-200 dark:border-amber-500/20 rounded-xl text-xs text-[var(--text-secondary)] ${className}`}
    >
      <ShieldCheck className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
      <div className="space-y-0.5">
        <p className="font-semibold text-[var(--text-primary)]">
          Privacy First &amp; Zero-Login
        </p>
        <p className="leading-relaxed">
          Photos are compressed client-side on your device. All cards and uploaded images automatically and permanently delete after 30 days.
        </p>
      </div>
      <Clock className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0 mt-0.5 ml-auto hidden sm:block" />
    </div>
  );
}
