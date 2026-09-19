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
    <div className="min-h-screen bg-[#fdfbf7] dark:bg-[#0c0f17] text-stone-900 dark:text-stone-100 flex flex-col transition-colors duration-300">
      {/* Header */}
      <header className="w-full max-w-lg mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 select-none group">
          <span className="text-2xl transform group-hover:scale-110 transition-transform">🐱</span>
          <span className="font-black text-lg tracking-tight bg-gradient-to-r from-orange-500 via-amber-500 to-rose-500 bg-clip-text text-transparent">
            WishCat
          </span>
        </Link>
        <ThemeToggle />
      </header>

      {/* Main Card View */}
      <main className="flex-1 w-full max-w-lg mx-auto px-4 py-4 flex flex-col items-center justify-center">
        <div className="w-full">
          <AnimatedCard card={card} initiallyOpen={false} interactive={true} />
        </div>

        {/* Action Buttons: WhatsApp, Copy, Download */}
        <div className="w-full max-w-md mt-6">
          <ReceiverActionButtons card={card} />
        </div>

        {/* Make One For Someone Else CTA */}
        <div className="w-full max-w-md mt-4 text-center">
          <Link
            href="/"
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-100 font-bold text-sm border border-stone-200 dark:border-stone-700 active:scale-95 transition-all shadow-sm"
          >
            <PlusCircle className="w-4 h-4 text-amber-500" />
            Make a WishCat for someone else
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-4 text-center text-xs text-stone-400 dark:text-stone-600">
        Delivered with love & purrs via WishCat
      </footer>
    </div>
  );
}
