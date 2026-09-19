import { NextRequest, NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { createCardSchema } from "@/lib/validation";
import { checkRateLimit } from "@/lib/ratelimit";
import { insertCard, uploadMultipleCardPhotos } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    // 1. Determine client IP for rate limiting
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "127.0.0.1";

    const { success, remaining, reset } = checkRateLimit(ip, 20, 10 * 60 * 1000);
    if (!success) {
      return NextResponse.json(
        {
          error: "Too many cards created from this network. Please wait a few minutes.",
          resetAt: reset,
        },
        { status: 429 }
      );
    }

    // 2. Parse & Validate request body
    const body = await req.json();
    const validationResult = createCardSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        {
          error: "Invalid card data",
          details: validationResult.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const input = validationResult.data;

    // 3. Generate nanoid
    const cardId = nanoid(10);

    // 4. Handle photos (support both list and single)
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

    // 5. Insert card
    const card = await insertCard(cardId, input, photoUrls);

    return NextResponse.json(
      {
        success: true,
        card,
        remaining,
      },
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
