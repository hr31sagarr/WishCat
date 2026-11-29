import { createClient } from "@supabase/supabase-js";
import type { CreateCardInput } from "@/lib/validation";

const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  "https://kgkwvrtdksbrllynjdoz.supabase.co";

const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "sb_publishable_6SmEzcKU8cTqeD88UHOZAQ_0aouS5qr";

export const supabaseServer = createClient(supabaseUrl, supabaseKey);

export interface CardRecord {
  id: string;
  receiver_name: string;
  age_or_years?: number | null;
  message: string;
  occasion: string;
  tone?: string | null;
  photo_urls: string[];
  sender_name?: string | null;
  theme_color?: string | null;
  created_at: string;
}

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
    // Strip data URI prefix if present
    const matches = base64.match(/^data:([A-Za-z-+/]+);base64,(.+)$/);
    let mimeType = "image/jpeg";
    let raw = base64;
    if (matches) {
      mimeType = matches[1];
      raw = matches[2];
    }

    const ext = mimeType.split("/")[1] ?? "jpg";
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
 * Insert a card into Supabase. Returns { card, persistedToDb }.
 */
export async function insertCard(
  cardId: string,
  input: CreateCardInput,
  photoUrls: string[]
): Promise<{ card: CardRecord; persistedToDb: boolean }> {
  const cardData: CardRecord = {
    id: cardId,
    receiver_name: input.receiver_name,
    age_or_years: input.age_or_years ?? null,
    message: input.message,
    occasion: input.occasion,
    tone: input.tone ?? null,
    photo_urls: photoUrls,
    sender_name: input.sender_name ?? null,
    theme_color: input.theme_color ?? null,
    created_at: new Date().toISOString(),
  };

  try {
    const { error } = await supabaseServer
      .from("cards")
      .insert(cardData)
      .select()
      .single();

    if (error) {
      console.error("DB insert error:", error.message);
      return { card: cardData, persistedToDb: false };
    }

    return { card: cardData, persistedToDb: true };
  } catch (err) {
    console.error("Unexpected DB error:", err);
    return { card: cardData, persistedToDb: false };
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
