import { cache } from "react";
import { decodeCardToken } from "@/lib/cardToken";
import { CAT_IMAGES } from "@/lib/catImages";
import { getCardTargetDate, toMonthDayIso } from "@/lib/countdown";
import { getCardById } from "@/lib/supabase/server";
import { normalizeCardStyle, type CardRecord } from "@/types/card";

export function buildDemoCard(): CardRecord {
  const upcoming = new Date();
  upcoming.setDate(upcoming.getDate() + 4);

  return {
    id: "demo",
    receiver_name: "Alex",
    age_or_years: 25,
    message:
      "Happy 25th Birthday, Alex! 🎉\n\nI sent WishCat's fastest 3D carrier pigeon across the skies to deliver this wax-sealed letter just for you. Wishing you a year brimming with cozy mornings, bold adventures, and endless reasons to celebrate.\n\nSpin the 3D birthday cake below and tap the candles to make a wish!",
    occasion: "birthday",
    tone: "warm",
    photo_urls: [
      CAT_IMAGES.birthday,
      CAT_IMAGES.celebrate,
      CAT_IMAGES.general,
    ],
    sender_name: "Your Friends",
    theme_color: "#EB6F82",
    card_style: {
      envelopeStyle: "blush-silk",
      sealDesign: "paw",
      effectPreset: "confetti",
      deliveryNote: "Sealed With Love",
      showInteractiveWidget: true,
      photoCaptions: [
        "Ready for cake & cat naps!",
        "Cheers to chapter 25!",
        "Always celebrating you",
      ],
      eventDate: toMonthDayIso(upcoming),
      countdownLock: false,
      soundVibe: "chimes",
    },
    reactions: [],
    created_at: "2026-12-01T00:00:00.000Z",
  };
}

/**
 * Memoized server-side card resolver shared between `generateMetadata` and `CardPage`.
 */
export const resolveCard = cache(
  async (
    id: string,
    dToken?: string,
    sToken?: string
  ): Promise<CardRecord | null> => {
    let card: CardRecord | null = null;

    if (id !== "demo") {
      card = await getCardById(id);
    }

    if (!card && dToken) {
      const decoded = decodeCardToken(dToken);
      if (decoded && typeof decoded.id === "string") {
        card = decoded as unknown as CardRecord;
      }
    }

    if (!card && id === "demo") {
      card = buildDemoCard();
    }

    if (!card) return null;

    if (
      sToken &&
      (!card.card_style || Object.keys(card.card_style).length === 0)
    ) {
      const decodedStyle = decodeCardToken(sToken);
      if (decodedStyle) {
        card = {
          ...card,
          card_style: normalizeCardStyle(decodedStyle),
        };
      }
    }

    return {
      ...card,
      card_style: normalizeCardStyle(card.card_style),
      reactions: Array.isArray(card.reactions) ? card.reactions : [],
    };
  }
);

export function computeCardLockState(
  card: CardRecord,
  previewBypass: boolean
): boolean {
  if (previewBypass) return false;
  const styleConfig = normalizeCardStyle(card.card_style);
  if (!styleConfig.countdownLock || !styleConfig.eventDate) return false;
  const target = getCardTargetDate(styleConfig.eventDate);
  return Boolean(target && target.getTime() > Date.now());
}
