export type Occasion = "birthday" | "anniversary";

export type Tone = "funny" | "emotional" | "roast";

export type Relation = "friend" | "partner" | "parent" | "sibling" | "colleague";

export type CatId = "judging" | "party" | "sleepy";

export type FrameId = "polaroid" | "neon" | "sparkle" | "floral";

export interface WishCard {
  id: string;
  occasion: Occasion;
  receiver_name: string;
  relation: Relation;
  age_or_years?: number | null;
  birthday_date?: string | null;
  message: string;
  tone: Tone;
  cat_id: CatId;
  frame_id: FrameId;
  photo_path?: string | null;
  photo_paths?: string[]; // Array of multiple photos
  created_at: string;
  expires_at: string;
}

export interface CreateCardInput {
  occasion: Occasion;
  receiver_name: string;
  relation: Relation;
  age_or_years?: number | null;
  birthday_date?: string | null;
  message: string;
  tone: Tone;
  cat_id: CatId;
  frame_id: FrameId;
  photo_base64?: string | null;
  photo_base64_list?: string[]; // Array of compressed photos (<500KB each)
}

export interface CatCharacter {
  id: CatId;
  name: string;
  tagline: string;
  description: string;
  bestFor: string;
  accentColor: string;
  themeColor: string;
}

export interface FrameOption {
  id: FrameId;
  name: string;
  description: string;
  previewClass: string;
}
