export const dynamic = "force-dynamic";

import Link from "next/link";
import { getCardById } from "@/lib/supabase/server";
import { decodeCardToken } from "@/lib/cardToken";
import CardView from "@/components/card/CardView";
import type { CardRecord } from "@/lib/supabase/server";

interface PageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ d?: string }>;
}

export default async function CardPage({ params, searchParams }: PageProps) {
  const { id } = await params;
  const { d } = await searchParams;

  let card: CardRecord | null = null;

  // 1. Try Supabase first
  if (id !== "demo") {
    card = await getCardById(id);
  }

  // 2. Fallback: decode ?d= token
  if (!card && d) {
    const decoded = decodeCardToken(d);
    if (decoded && typeof decoded.id === "string") {
      card = decoded as unknown as CardRecord;
    }
  }

  // 3. Demo card
  if (!card && id === "demo") {
    card = {
      id: "demo",
      receiver_name: "Alex",
      age_or_years: 25,
      message:
        "Wishing you a wonderful birthday filled with joy, laughter, and all the things that make you happy! 🎉🎂",
      occasion: "birthday",
      tone: "warm",
      photo_urls: [],
      sender_name: "Your Friends",
      theme_color: "#f97316",
      created_at: new Date().toISOString(),
    };
  }

  if (!card) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-pink-50 p-4">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-4">🐱</div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Card Not Found</h1>
          <p className="text-gray-600 mb-6">
            This card may have expired or the link is incorrect.
          </p>
          <Link
            href="/"
            className="inline-block px-6 py-3 bg-orange-500 text-white rounded-full font-semibold hover:bg-orange-600 transition-colors"
          >
            Create a Card 🎉
          </Link>
        </div>
      </div>
    );
  }

  return <CardView card={card} />;
}
