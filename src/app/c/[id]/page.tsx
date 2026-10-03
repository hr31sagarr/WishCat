import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchCardById } from "@/lib/supabase/server";
import { AnimatedCard } from "@/components/card/AnimatedCard";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { CAT_CHARACTERS } from "@/lib/constants";
import { Sparkles, PlusCircle } from "lucide-react";
import ReceiverActionButtons from "./ReceiverActionButtons";

interface ReceiverPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: ReceiverPageProps): Promise<Metadata> {
  const { id } = await params;
  const card = await fetchCardById(id);

  if (!card) {
    return {
      title: "WishCat - Card Not Found",
      description: "This card could not be found or has expired.",
    };
  }

  const occasionLabel = card.occasion === "birthday" ? "Birthday" : "Anniversary";
  const cat = CAT_CHARACTERS.find((c) => c.id === card.cat_id) || CAT_CHARACTERS[0];

  return {
    title: `🐾 A ${occasionLabel} Wish for ${card.receiver_name}! | WishCat`,
    description: `Delivered by ${cat.name}. Open your animated card to see the furry surprise!`,
    openGraph: {
      title: `🐾 A ${occasionLabel} Wish for ${card.receiver_name}!`,
      description: `Delivered by ${cat.name} with purrs & joy. Tap to open!`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `A ${occasionLabel} Wish for ${card.receiver_name}!`,
      description: `Delivered by ${cat.name} with purrs & joy. Tap to open!`,
    },
  };
}

export default async function ReceiverPage({ params }: ReceiverPageProps) {
  const { id } = await params;
  const card = await fetchCardById(id);

  if (!card) {
    return (
      <div className="min-h-screen bg-[#fdfbf7] dark:bg-[#0c0f17] text-stone-900 dark:text-stone-100 flex flex-col items-center justify-center p-4 text-center">
        <div className="w-20 h-20 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center text-4xl mb-4">
          😿
        </div>
        <h1 className="text-2xl sm:text-3xl font-black mb-2">Card Not Found</h1>
        <p className="text-sm text-stone-500 dark:text-stone-400 max-w-sm mb-6 leading-relaxed">
          This card may have expired after 30 days or the link might be mistyped.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-orange-500 via-amber-500 to-rose-500 text-white font-bold text-base shadow-lg shadow-orange-500/25 active:scale-95 transition-all"
        >
          <Sparkles className="w-5 h-5" />
          Make a New WishCat
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0e071c] via-[#090514] to-[#04020a] text-[#fdfcf9] flex flex-col selection:bg-rose-500/30 selection:text-pink-200">
      {/* Ambient Lighting Orbs */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-b from-rose-500/20 via-pink-500/12 to-transparent blur-[130px] pointer-events-none -z-10" />

      {/* Header */}
      <header className="w-full max-w-2xl mx-auto px-4 py-5 sm:py-6 flex items-center justify-between z-20">
        <Link href="/" className="flex items-center gap-2 select-none group">
          <span className="text-2xl transform group-hover:scale-125 group-hover:rotate-6 transition-all duration-300">🐱</span>
          <span className="font-serif font-bold text-xl tracking-tight text-white">
            Wish<span className="loving-gradient-text">Cat</span>
          </span>
        </Link>
        <ThemeToggle />
      </header>

      {/* Main Card View */}
      <main className="flex-1 w-full max-w-2xl mx-auto px-4 py-3 flex flex-col items-center justify-center z-10">
        <div className="w-full">
          <AnimatedCard card={card} initiallyOpen={false} interactive={true} />
        </div>

        {/* Action Buttons: WhatsApp, Copy, Download */}
        <div className="w-full max-w-xl mt-8">
          <ReceiverActionButtons card={card} />
        </div>

        {/* Make One For Someone Else CTA */}
        <div className="w-full max-w-xl mt-4 text-center">
          <Link
            href="/"
            className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-gradient-to-br from-[#1d1033] to-[#120822] hover:from-[#251540] hover:to-[#170b2b] text-pink-100 font-bold text-sm border-2 border-pink-500/30 hover:border-pink-400 active:scale-98 transition-all shadow-xl shadow-rose-950/25"
          >
            <PlusCircle className="w-4 h-4 text-rose-400" />
            <span>Create a magical WishCat for someone else</span>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-xs text-stone-500">
        Crafted with heartfelt joy via WishCat • A celebration designed to be remembered
      </footer>
    </div>
  );
}
