import { WishCard } from "@/types/card";

// In-memory global store to hold created cards when Supabase is not yet configured
declare global {
  // eslint-disable-next-line no-var
  var __WISHCAT_CARDS__: Map<string, WishCard> | undefined;
}

if (!globalThis.__WISHCAT_CARDS__) {
  globalThis.__WISHCAT_CARDS__ = new Map<string, WishCard>();

  // Add a sample card so /c/demo is instantly viewable
  const sampleCard: WishCard = {
    id: "demo",
    occasion: "birthday",
    receiver_name: "Alex",
    relation: "friend",
    age_or_years: 25,
    birthday_date: "10-25",
    message: "Happy 25th birthday Alex! My human says you are the coolest friend ever. I still think I'm cooler, but you're a close second. Have a purr-fect day!",
    tone: "funny",
    cat_id: "party",
    frame_id: "polaroid",
    photo_path: null,
    photo_paths: [],
    created_at: new Date().toISOString(),
    expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
  };

  globalThis.__WISHCAT_CARDS__.set("demo", sampleCard);
}

export const mockStore = {
  getCard(id: string): WishCard | null {
    return globalThis.__WISHCAT_CARDS__?.get(id) || null;
  },
  saveCard(card: WishCard): WishCard {
    globalThis.__WISHCAT_CARDS__?.set(card.id, card);
    return card;
  },
  deleteExpired(): number {
    const now = new Date();
    let count = 0;
    for (const [id, card] of globalThis.__WISHCAT_CARDS__?.entries() || []) {
      if (new Date(card.expires_at) < now) {
        globalThis.__WISHCAT_CARDS__?.delete(id);
        count++;
      }
    }
    return count;
  },
};
