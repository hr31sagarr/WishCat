import { createClient } from "@supabase/supabase-js";
import { CreateCardInput, WishCard } from "@/types/card";
import { mockStore } from "./mock";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

export const isServerSupabaseConfigured = Boolean(supabaseUrl && serviceRoleKey);

export function getServerSupabase() {
  if (!isServerSupabaseConfigured) return null;
  return createClient(supabaseUrl!, serviceRoleKey!, {
    auth: {
      persistSession: false,
    },
  });
}

/**
 * Uploads a base64-encoded compressed image to Supabase Storage.
 */
export async function uploadCardPhoto(
  cardId: string,
  base64Data: string,
  index = 0
): Promise<string | null> {
  const supabase = getServerSupabase();
  if (!supabase) {
    return base64Data;
  }

  try {
    const matches = base64Data.match(/^data:([A-Za-z-+/]+);base64,(.+)$/);
    if (!matches || matches.length !== 3) {
      return null;
    }

    const mimeType = matches[1];
    const buffer = Buffer.from(matches[2], "base64");
    const extension = mimeType.split("/")[1] || "jpg";
    const filePath = `card-${cardId}-${index}-${Date.now()}.${extension}`;

    const { error } = await supabase.storage
      .from("card-photos")
      .upload(filePath, buffer, {
        contentType: mimeType,
        upsert: true,
      });

    if (error) {
      console.error("Supabase storage upload error:", error);
      return null;
    }

    const { data: publicUrlData } = supabase.storage
      .from("card-photos")
      .getPublicUrl(filePath);

    return publicUrlData.publicUrl;
  } catch (err) {
    console.error("Error processing photo upload:", err);
    return null;
  }
}

/**
 * Uploads multiple base64 photos and returns the array of URLs.
 */
export async function uploadMultipleCardPhotos(
  cardId: string,
  base64List: string[]
): Promise<string[]> {
  const urls: string[] = [];
  for (let i = 0; i < base64List.length; i++) {
    const url = await uploadCardPhoto(cardId, base64List[i], i);
    if (url) urls.push(url);
  }
  return urls;
}

/**
 * Fetches a single wish card by ID (server-side).
 */
export async function fetchCardById(id: string): Promise<WishCard | null> {
  const supabase = getServerSupabase();
  if (!supabase) {
    return mockStore.getCard(id);
  }

  try {
    const { data, error } = await supabase
      .from("cards")
      .select("*")
      .eq("id", id)
      .single();

    if (error || !data) {
      return mockStore.getCard(id);
    }

    const card = data as WishCard;
    // Normalize photo_paths if empty or legacy
    if (!card.photo_paths && card.photo_path) {
      card.photo_paths = [card.photo_path];
    } else if (!card.photo_paths) {
      card.photo_paths = [];
    }

    return card;
  } catch {
    return mockStore.getCard(id);
  }
}

/**
 * Inserts a new card into Supabase (or mock store).
 */
export async function insertCard(
  id: string,
  input: CreateCardInput,
  photoUrls: string[]
): Promise<WishCard> {
  const now = new Date();
  const expiresAt = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

  const cardRecord: WishCard = {
    id,
    occasion: input.occasion,
    receiver_name: input.receiver_name,
    relation: input.relation,
    age_or_years: input.age_or_years ?? null,
    birthday_date: input.birthday_date || null,
    message: input.message,
    tone: input.tone,
    cat_id: input.cat_id,
    frame_id: input.frame_id,
    photo_path: photoUrls[0] || null,
    photo_paths: photoUrls,
    created_at: now.toISOString(),
    expires_at: expiresAt.toISOString(),
  };

  const supabase = getServerSupabase();
  if (!supabase) {
    return mockStore.saveCard(cardRecord);
  }

  const { data, error } = await supabase
    .from("cards")
    .insert([cardRecord])
    .select()
    .single();

  if (error) {
    // If Supabase table does not yet have birthday_date column, retry without it
    if (error.message && (error.message.includes("birthday_date") || error.code === "PGRST204")) {
      const { birthday_date: _, ...fallbackRecord } = cardRecord;
      const retry = await supabase.from("cards").insert([fallbackRecord]).select().single();
      if (!retry.error) {
        return { ...(retry.data as WishCard), birthday_date: input.birthday_date || null };
      }
    }
    console.error("Supabase insert error, falling back to local store:", error);
    return mockStore.saveCard(cardRecord);
  }

  return data as WishCard;
}

/**
 * Deletes cards that have expired past 30 days.
 */
export async function deleteExpiredCards(): Promise<{ deletedCards: number }> {
  const supabase = getServerSupabase();
  if (!supabase) {
    const count = mockStore.deleteExpired();
    return { deletedCards: count };
  }

  // 1. Fetch expired cards to discover photos that need removal from storage
  const { data: expiredCards } = await supabase
    .from("cards")
    .select("id, photo_path, photo_paths")
    .lt("expires_at", new Date().toISOString());

  if (expiredCards && expiredCards.length > 0) {
    const filePathsToRemove: string[] = [];
    for (const card of expiredCards) {
      const paths: string[] = [];
      if (Array.isArray(card.photo_paths)) paths.push(...card.photo_paths);
      if (card.photo_path) paths.push(card.photo_path);

      for (const p of paths) {
        if (!p || p.startsWith("data:")) continue;
        // Extract filename from public URL: .../card-photos/<filename>
        const parts = p.split("/card-photos/");
        if (parts.length > 1) {
          filePathsToRemove.push(parts[1]);
        }
      }
    }

    if (filePathsToRemove.length > 0) {
      try {
        await supabase.storage.from("card-photos").remove(filePathsToRemove);
      } catch (storageErr) {
        console.error("Error removing expired photos from storage:", storageErr);
      }
    }
  }

  // 2. Delete the expired database records
  const { data, error } = await supabase
    .from("cards")
    .delete()
    .lt("expires_at", new Date().toISOString())
    .select("id");

  if (error) {
    console.error("Error executing deleteExpiredCards:", error);
    return { deletedCards: 0 };
  }

  return { deletedCards: data?.length ?? 0 };
}
