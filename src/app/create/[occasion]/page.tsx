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
      <div className="min-h-screen bg-gradient-to-b from-[#0e071c] via-[#090514] to-[#04020a] text-[#fdfcf9] flex flex-col selection:bg-rose-500/30 selection:text-pink-200">
        {/* Ambient Lighting Orbs */}
        <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-b from-rose-500/20 via-pink-500/15 to-transparent blur-[130px] pointer-events-none -z-10" />

        {/* Navigation Bar */}
        <header className="w-full max-w-4xl mx-auto px-4 py-5 sm:py-6 flex items-center justify-between z-20">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-pink-200 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Home</span>
          </Link>

          <Link href="/" className="flex items-center gap-2 select-none group">
            <span className="text-2xl transform group-hover:scale-125 group-hover:rotate-6 transition-all duration-300">🐱</span>
            <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-white">
              Wish<span className="loving-gradient-text">Cat</span>
            </span>
          </Link>

          <div className="flex items-center gap-2.5">
            <SoundToggle />
            <ThemeToggle />
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-4 sm:py-8 flex flex-col justify-center z-10">
          <div className="text-center mb-6">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-rose-500/20 via-pink-500/20 to-purple-500/20 border border-pink-400/35 text-pink-200 mb-2 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-pink-300" />
              {occasion === "birthday" ? "Birthday Celebration Studio" : "Anniversary Celebration Studio"}
            </span>
          </div>

          <CreatorWizard />
        </main>

        {/* Footer */}
        <footer className="py-6 text-center text-xs text-stone-500">
          WishCat • Handcrafted with love and festive feline magic
        </footer>
      </div>
    </CreatorProvider>
  );
}
