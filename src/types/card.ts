export type Occasion = "birthday" | "anniversary" | "love" | "general";

export type EnvelopeStyle =
  | "ivory-linen"
  | "blush-silk"
  | "midnight-gold"
  | "kraft-airmail";

export type SealDesign = "paw" | "heart" | "star" | "crown";

export type EffectPreset = "confetti" | "hearts" | "sparkles" | "paws";

export type SoundVibe = "chimes" | "musicbox" | "party" | "silent";

export interface CardStyleConfig {
  envelopeStyle: EnvelopeStyle;
  sealDesign: SealDesign;
  effectPreset: EffectPreset;
  deliveryNote: string;
  showInteractiveWidget: boolean;
  photoCaptions: string[];
  eventDate?: string;
  countdownLock?: boolean;
  soundVibe?: SoundVibe;
}

export const DEFAULT_CARD_STYLE: CardStyleConfig = {
  envelopeStyle: "blush-silk",
  sealDesign: "paw",
  effectPreset: "confetti",
  deliveryNote: "Sealed With Love",
  showInteractiveWidget: true,
  photoCaptions: [],
  eventDate: "",
  countdownLock: false,
  soundVibe: "chimes",
};

export interface CardReactionEntry {
  id: string;
  emoji: string;
  label: string;
  note?: string;
  author?: string;
  createdAt: string;
}

export interface CardRecord {
  id: string;
  receiver_name: string;
  age_or_years?: number | null;
  message: string;
  occasion: Occasion | string;
  tone?: string | null;
  photo_urls: string[];
  sender_name?: string | null;
  theme_color?: string | null;
  card_style?: Partial<CardStyleConfig> | null;
  reactions?: CardReactionEntry[] | null;
  created_at: string;
}

export interface BirthdayEvent {
  id: string;
  name: string;
  /** Month-day in MM-DD or full YYYY-MM-DD */
  date: string;
  birthYear?: number | null;
  occasion: Occasion;
  source: "google" | "local" | "demo";
  googleEventId?: string;
  notes?: string;
  cardUrl?: string;
  reminderEnabled?: boolean;
}

const VALID_ENVELOPES = new Set<EnvelopeStyle>([
  "ivory-linen",
  "blush-silk",
  "midnight-gold",
  "kraft-airmail",
]);

const VALID_SEALS = new Set<SealDesign>(["paw", "heart", "star", "crown"]);

const VALID_EFFECTS = new Set<EffectPreset>([
  "confetti",
  "hearts",
  "sparkles",
  "paws",
]);

const VALID_VIBES = new Set<SoundVibe>([
  "chimes",
  "musicbox",
  "party",
  "silent",
]);

/**
 * Normalizes a partial or missing card_style object into a complete CardStyleConfig.
 */
export function normalizeCardStyle(
  style?: Partial<CardStyleConfig> | null
): CardStyleConfig {
  if (!style) return { ...DEFAULT_CARD_STYLE };

  const rawEventDate =
    typeof style.eventDate === "string" ? style.eventDate.trim() : "";

  return {
    envelopeStyle:
      style.envelopeStyle && VALID_ENVELOPES.has(style.envelopeStyle)
        ? style.envelopeStyle
        : DEFAULT_CARD_STYLE.envelopeStyle,
    sealDesign:
      style.sealDesign && VALID_SEALS.has(style.sealDesign)
        ? style.sealDesign
        : DEFAULT_CARD_STYLE.sealDesign,
    effectPreset:
      style.effectPreset && VALID_EFFECTS.has(style.effectPreset)
        ? style.effectPreset
        : DEFAULT_CARD_STYLE.effectPreset,
    deliveryNote:
      typeof style.deliveryNote === "string" && style.deliveryNote.trim()
        ? style.deliveryNote.trim().slice(0, 48)
        : DEFAULT_CARD_STYLE.deliveryNote,
    showInteractiveWidget:
      typeof style.showInteractiveWidget === "boolean"
        ? style.showInteractiveWidget
        : DEFAULT_CARD_STYLE.showInteractiveWidget,
    photoCaptions: Array.isArray(style.photoCaptions)
      ? style.photoCaptions
          .slice(0, 10)
          .map((c) => (typeof c === "string" ? c.slice(0, 120) : ""))
      : [],
    eventDate: rawEventDate.slice(0, 40),
    countdownLock: Boolean(style.countdownLock && rawEventDate),
    soundVibe:
      style.soundVibe && VALID_VIBES.has(style.soundVibe)
        ? style.soundVibe
        : DEFAULT_CARD_STYLE.soundVibe,
  };
}
