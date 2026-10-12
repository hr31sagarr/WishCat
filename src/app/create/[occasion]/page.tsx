"use client";

import React from "react";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { CreatorProvider } from "@/context/CreatorContext";
import { CreatorWizard } from "@/components/creator/CreatorWizard";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { SoundToggle } from "@/components/card/SoundToggle";
import { Occasion } from "@/types/card";
import { ArrowLeft, Cake, Heart } from "lucide-react";

export default function CreatePage() {
  const params = useParams();
  const occasionParam = params?.occasion as string;

  if (occasionParam !== "birthday" && occasionParam !== "anniversary") {
    notFound();
  }

  const occasion = occasionParam as Occasion;
  const isBirthday = occasion === "birthday";

  return (
    <CreatorProvider initialOccasion={occasion}>
      <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] flex flex-col overflow-x-hidden">

        {/* Ambient orbs */}
        <div aria-hidden="true" className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-rose-500/8 dark:bg-rose-500/18 blur-[120px]" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-purple-600/5 dark:bg-purple-600/12 blur-[140px]" />
        </div>

        {/* Navigation */}
        <header className="w-full max-w-4xl mx-auto px-4 py-4 sm:py-5 flex items-center justify-between z-20">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Home</span>
          </Link>

          <Link href="/" className="flex items-center gap-2.5 select-none group">
            <span className="text-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 inline-block">
              🐱
            </span>
            <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-[var(--text-primary)]">
              Wish<span className="loving-gradient-text">Cat</span>
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <SoundToggle />
            <ThemeToggle />
          </div>
        </header>

        {/* Occasion badge */}
        <div className="w-full max-w-4xl mx-auto px-4 pb-2 flex justify-center">
          <span className={`pill inline-flex gap-2 shadow-sm ${isBirthday ? "pill-accent" : "pill-purple"}`}>
            {isBirthday
              ? <><Cake className="w-3 h-3" /><span>Birthday Celebration Studio</span></>
              : <><Heart className="w-3 h-3 fill-current" /><span>Anniversary Celebration Studio</span></>
            }
          </span>
        </div>

        {/* Wizard */}
        <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-4 sm:py-8 flex flex-col justify-center z-10">
          <CreatorWizard />
        </main>

        {/* Footer */}
        <footer className="py-6 text-center text-xs text-[var(--text-muted)]">
          WishCat · Handcrafted with love and festive feline magic
        </footer>
      </div>
    </CreatorProvider>
  );
}
