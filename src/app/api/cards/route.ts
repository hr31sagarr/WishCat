import { NextRequest, NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { createCardSchema } from "@/lib/validation";
import { checkRateLimit } from "@/lib/ratelimit";
import { insertCard, uploadMultipleCardPhotos } from "@/lib/supabase/server";
import { encodeCardToken } from "@/lib/cardToken";

export async function POST(req: NextRequest) {
  try {
    // 1. Rate limit by IP
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "127.0.0.1";

    const { success, remaining, reset } = checkRateLimit(ip, 20, 10 * 60 * 1000);
    if (!success) {
      return NextResponse.json(
        {
          error:
            "Too many cards created from this network. Please wait a few minutes.",
          resetAt: reset,
        },
        { status: 429 }
      );
    }

    // 2. Parse & validate
    const body: unknown = await req.json();
    const validationResult = createCardSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        {
          error: "Please double-check your card details and try again.",
          details: validationResult.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const input = validationResult.data;
    const cardId = nanoid(10);

    // 3. Upload photos
    const photosToUpload: string[] = [];
    if (input.photo_base64_list && input.photo_base64_list.length > 0) {
      photosToUpload.push(...input.photo_base64_list);
    } else if (input.photo_base64) {
      photosToUpload.push(input.photo_base64);
    }

    let photoUrls: string[] = [];
    if (photosToUpload.length > 0) {
      photoUrls = await uploadMultipleCardPhotos(cardId, photosToUpload);
    }

    // 4. Insert card
    const { card, persistedToDb, cardStylePersisted } = await insertCard(
      cardId,
      input,
      photoUrls
    );

    // 5. Build share path with graceful fallback tokens if DB or card_style isn't persisted
    let sharePath = `/c/${cardId}`;
    if (!persistedToDb) {
      const tokenData = {
        id: cardId,
        receiver_name: card.receiver_name,
        age_or_years: card.age_or_years,
        message: card.message,
        occasion: card.occasion,
        tone: card.tone,
        sender_name: card.sender_name,
        theme_color: card.theme_color,
        card_style: card.card_style,
        created_at: card.created_at,
        photo_urls: photoUrls,
      };
      const token = encodeCardToken(tokenData);
      sharePath = `/c/${cardId}?d=${token}`;
    } else if (!cardStylePersisted && card.card_style) {
      const styleToken = encodeCardToken(
        card.card_style as Record<string, unknown>
      );
      sharePath = `/c/${cardId}?s=${styleToken}`;
    }

    return NextResponse.json(
      { success: true, card, sharePath, remaining },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating card:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred while creating the card." },
      { status: 500 }
    );
  }
}
