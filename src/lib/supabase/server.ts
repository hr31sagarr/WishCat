import { createClient } from "@supabase/supabase-js";
import type { CreateCardInput } from "@/lib/validation";
import {
  normalizeCardStyle,
  type CardReactionEntry,
  type CardRecord,
} from "@/types/card";
import { getSupabaseConfig } from "./config";

export type { CardRecord };

const { url, key } = getSupabaseConfig();

export const supabaseServer = createClient(url, key);

const ALLOWED_IMAGE_EXTS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
};

/**
 * Upload a single base64 photo to Supabase Storage.
 * Returns the public URL or null on failure.
 */
export async function uploadCardPhoto(
  cardId: string,
  base64: string,
  index: number
): Promise<string | null> {
  try {
    const matches = base64.match(
      /^data:([A-Za-z0-9+.-]+\/[A-Za-z0-9+.-]+);base64,(.+)$/
    );
    let mimeType = "image/jpeg";
    let raw = base64;
    if (matches) {
      mimeType = matches[1].toLowerCase();
      raw = matches[2];
    }

    const ext = ALLOWED_IMAGE_EXTS[mimeType] ?? "jpg";
    const path = `cards/${cardId}/${index}.${ext}`;

    let buffer: Buffer | Uint8Array;
    if (typeof Buffer !== "undefined") {
      buffer = Buffer.from(raw, "base64");
    } else {
      const binary = atob(raw);
      buffer = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        buffer[i] = binary.charCodeAt(i);
      }
    }

    const { error } = await supabaseServer.storage
      .from("card-photos")
      .upload(path, buffer, { contentType: mimeType, upsert: true });

    if (error) {
      console.error("Photo upload error:", error.message);
      return null;
    }

    const { data } = supabaseServer.storage
      .from("card-photos")
      .getPublicUrl(path);
    return data.publicUrl;
  } catch (err) {
    console.error("Unexpected upload error:", err);
    return null;
  }
}

/**
 * Upload multiple base64 photos. Returns array of public URLs (skips failures).
 */
export async function uploadMultipleCardPhotos(
  cardId: string,
  base64List: string[]
): Promise<string[]> {
  const results = await Promise.all(
    base64List.map((b64, i) => uploadCardPhoto(cardId, b64, i))
  );
  return results.filter((url): url is string => url !== null);
}

/**
 * Insert a card into Supabase. Gracefully falls back if `card_style` or
 * `reactions` columns have not yet been migrated on the remote database.
 */
export async function insertCard(
  cardId: string,
  input: CreateCardInput,
  photoUrls: string[]
): Promise<{
  card: CardRecord;
  persistedToDb: boolean;
  cardStylePersisted: boolean;
}> {
  const normalizedStyle = normalizeCardStyle(input.card_style);
  const now = new Date().toISOString();

  const cardData: CardRecord = {
    id: cardId,
    receiver_name: input.receiver_name,
    age_or_years: input.age_or_years ?? null,
    message: input.message,
    occasion: input.occasion,
    tone: input.tone ?? null,
    photo_urls: photoUrls,
    sender_name: input.sender_name ?? null,
    theme_color: input.theme_color ?? "#E8614D",
    card_style: normalizedStyle,
    reactions: [],
    created_at: now,
  };

  try {
    const { error } = await supabaseServer
      .from("cards")
      .insert(cardData)
      .select()
      .single();

    if (!error) {
      return {
        card: cardData,
        persistedToDb: true,
        cardStylePersisted: true,
      };
    }

    // Retry without reactions/card_style if live schema hasn't migrated yet
    const msg = error.message?.toLowerCase() ?? "";
    if (msg.includes("card_style") || msg.includes("reactions")) {
      const legacyPayload = {
        id: cardData.id,
        receiver_name: cardData.receiver_name,
        age_or_years: cardData.age_or_years,
        message: cardData.message,
        occasion: cardData.occasion,
        tone: cardData.tone,
        photo_urls: cardData.photo_urls,
        sender_name: cardData.sender_name,
        theme_color: cardData.theme_color,
        created_at: cardData.created_at,
      };

      const { error: fallbackError } = await supabaseServer
        .from("cards")
        .insert(legacyPayload)
        .select()
        .single();

      if (!fallbackError) {
        return {
          card: cardData,
          persistedToDb: true,
          cardStylePersisted: false,
        };
      }
    }

    console.error("DB insert error:", error.message);
    return {
      card: cardData,
      persistedToDb: false,
      cardStylePersisted: false,
    };
  } catch (err) {
    console.error("Unexpected DB error:", err);
    return {
      card: cardData,
      persistedToDb: false,
      cardStylePersisted: false,
    };
  }
}

/**
 * Fetch a card by ID from Supabase.
 */
export async function getCardById(
  cardId: string
): Promise<CardRecord | null> {
  try {
    const { data, error } = await supabaseServer
      .from("cards")
      .select("*")
      .eq("id", cardId)
      .single();

    if (error || !data) return null;
    return data as CardRecord;
  } catch {
    return null;
  }
}

/**
 * Appends a recipient Thank-You reaction to a card if DB supports `reactions`.
 */
export async function appendCardReaction(
  cardId: string,
  reaction: CardReactionEntry
): Promise<{ persisted: boolean; reactions: CardReactionEntry[] }> {
  try {
    const existing = await getCardById(cardId);
    const prev = Array.isArray(existing?.reactions) ? existing.reactions : [];
    const next = [...prev.slice(-19), reaction];

    const { error } = await supabaseServer
      .from("cards")
      .update({ reactions: next })
      .eq("id", cardId);

    if (error) {
      return { persisted: false, reactions: next };
    }
    return { persisted: true, reactions: next };
  } catch {
    return { persisted: false, reactions: [reaction] };
  }
}
