"use client";

import React from "react";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { CreatorProvider } from "@/context/CreatorContext";
import { CreatorWizard } from "@/components/creator/CreatorWizard";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { SoundToggle } from "@/components/card/SoundToggle";
import { Occasion } from "@/types/card";
import { ArrowLeft, Sparkles } from "lucide-react";

export default function CreatePage() {
  const params = useParams();
  const occasionParam = params?.occasion as string;

  if (occasionParam !== "birthday" && occasionParam !== "anniversary") {
    notFound();
  }

  const occasion = occasionParam as Occasion;

  return (
    <CreatorProvider initialOccasion={occasion}>
      <div className="min-h-screen bg-[#fdfbf7] dark:bg-[#0c0f17] text-stone-900 dark:text-stone-100 flex flex-col transition-colors duration-300">
        {/* Navigation Bar */}
        <header className="w-full max-w-4xl mx-auto px-4 py-4 sm:py-6 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Home</span>
          </Link>

          <Link href="/" className="flex items-center gap-2 select-none group">
            <span className="text-2xl transform group-hover:scale-110 transition-transform">🐱</span>
            <span className="font-black text-lg sm:text-xl tracking-tight bg-gradient-to-r from-orange-500 via-amber-500 to-rose-500 bg-clip-text text-transparent">
              WishCat
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <SoundToggle />
            <ThemeToggle />
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-3 sm:py-6 flex flex-col justify-center">
          <div className="text-center mb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              {occasion === "birthday" ? "Birthday Creator" : "Anniversary Creator"}
            </span>
          </div>

          <CreatorWizard />
        </main>

        {/* Footer */}
        <footer className="py-4 text-center text-xs text-stone-400 dark:text-stone-600">
          WishCat • Delivered with 100% genuine purrs
        </footer>
      </div>
    </CreatorProvider>
  );
}
