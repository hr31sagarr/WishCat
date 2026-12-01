export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import Link from "next/link";
import CardView from "@/components/card/CardView";
import { computeCardLockState, resolveCard } from "@/lib/cardLoader";
import { OCCASION_MAP } from "@/lib/cardTemplates";
import { CAT_IMAGES } from "@/lib/catImages";
import type { Occasion } from "@/types/card";

interface PageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ d?: string; s?: string; preview?: string }>;
}

export async function generateMetadata({
  params,
  searchParams,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const { d, s } = await searchParams;

  const card = await resolveCard(id, d, s);
  if (!card) {
    return {
      title: "Card Not Found — WishCat",
      description: "This carrier pigeon delivery could not be found.",
    };
  }

  const occasionMeta =
    OCCASION_MAP[(card.occasion as Occasion) || "general"] ??
    OCCASION_MAP.general;

  const title = `Special 3D Pigeon Delivery for ${card.receiver_name} — WishCat`;
  const description = card.sender_name
    ? `${card.sender_name} sent you a wax-sealed 3D ${occasionMeta.label.toLowerCase()} card via WishCat Carrier Pigeon. Tap to break the wax seal!`
    : `You received a wax-sealed 3D ${occasionMeta.label.toLowerCase()} card via WishCat Carrier Pigeon. Tap to open!`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function CardPage({ params, searchParams }: PageProps) {
  const { id } = await params;
  const { d, s, preview } = await searchParams;

  const card = await resolveCard(id, d, s);

  if (!card) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dots p-4">
        <div className="text-center max-w-md bg-white rounded-[30px] border border-[#f1ddd6] card-cuddle p-8 sm:p-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={CAT_IMAGES.notFound}
            alt="Confused cat"
            className="w-24 h-24 rounded-full object-cover ring-4 ring-[#fff5f0] shadow-md mx-auto mb-5"
          />
          <h1 className="font-display text-2xl sm:text-3xl text-[#3b2624] mb-2">
            Letter Not Found
          </h1>
          <p className="text-[#7c635e] text-sm mb-6 leading-relaxed">
            Our little carrier pigeon checked every mailbox, but this link may
            be incomplete or expired.
          </p>
          <Link
            href="/"
            className="inline-flex items-center justify-center px-6 py-3 bg-[#EB6F82] text-white rounded-2xl font-bold hover:opacity-95 transition-all btn-press shadow-xs"
          >
            Write a New Loving Card
          </Link>
        </div>
      </div>
    );
  }

  const initiallyLocked = computeCardLockState(card, preview === "1");

  return <CardView card={card} initiallyLocked={initiallyLocked} />;
}
