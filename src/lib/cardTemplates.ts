import { CAT_IMAGES } from "./catImages";
import type {
  EffectPreset,
  EnvelopeStyle,
  Occasion,
  SealDesign,
} from "@/types/card";

export interface OccasionMeta {
  value: Occasion;
  label: string;
  tagline: string;
  image: string;
  defaultEffect: EffectPreset;
  defaultSeal: SealDesign;
  ageLabel: string;
  agePlaceholder: string;
  widgetTitle: string;
}

export const OCCASIONS: OccasionMeta[] = [
  {
    value: "birthday",
    label: "Birthday",
    tagline: "Candles, wishes & sweet surprises",
    image: CAT_IMAGES.birthday,
    defaultEffect: "confetti",
    defaultSeal: "paw",
    ageLabel: "Turning Age",
    agePlaceholder: "e.g. 25",
    widgetTitle: "Interactive 3D Sprinkle Cake",
  },
  {
    value: "anniversary",
    label: "Anniversary",
    tagline: "Milestones & cherished memories",
    image: CAT_IMAGES.anniversary,
    defaultEffect: "sparkles",
    defaultSeal: "crown",
    ageLabel: "Years Together",
    agePlaceholder: "e.g. 5",
    widgetTitle: "Virtual Hug & Keepsake Bouquet",
  },
  {
    value: "love",
    label: "Love",
    tagline: "Tender notes straight from the heart",
    image: CAT_IMAGES.love,
    defaultEffect: "hearts",
    defaultSeal: "heart",
    ageLabel: "Special Number",
    agePlaceholder: "e.g. 365",
    widgetTitle: "Virtual Hug Heart Gauge",
  },
  {
    value: "general",
    label: "Celebration",
    tagline: "Big hugs, proud moments & cheers",
    image: CAT_IMAGES.general,
    defaultEffect: "paws",
    defaultSeal: "paw",
    ageLabel: "Milestone",
    agePlaceholder: "e.g. 1",
    widgetTitle: "Floating Wish Lanterns",
  },
];

export const OCCASION_MAP: Record<Occasion, OccasionMeta> = {
  birthday: OCCASIONS[0],
  anniversary: OCCASIONS[1],
  love: OCCASIONS[2],
  general: OCCASIONS[3],
};

export const TONES = [
  { value: "warm", label: "Warm", hint: "Cozy, genuine & affectionate" },
  { value: "funny", label: "Funny", hint: "Witty, lighthearted & playful" },
  { value: "heartfelt", label: "Heartfelt", hint: "Deeply personal & moving" },
  { value: "formal", label: "Classic", hint: "Polished, graceful & timeless" },
  { value: "playful", label: "Playful", hint: "Upbeat, bubbly & expressive" },
  { value: "inspirational", label: "Inspiring", hint: "Uplifting & forward-looking" },
] as const;

export const THEME_COLORS = [
  { hex: "#EB6F82", name: "Strawberry Blush" },
  { hex: "#EE7B63", name: "Peach Coral" },
  { hex: "#E59B49", name: "Honey Butter" },
  { hex: "#9B86D4", name: "Lavender Dream" },
  { hex: "#67A0E0", name: "Daydream Sky" },
  { hex: "#69A988", name: "Matcha Mint" },
] as const;

export interface EnvelopeTheme {
  id: EnvelopeStyle;
  name: string;
  description: string;
  paperBg: string;
  paperSecondary: string;
  flapBg: string;
  linerBg: string;
  inkColor: string;
  mutedInk: string;
  borderColor: string;
  isDark: boolean;
  hasAirmailTrim?: boolean;
}

export const ENVELOPE_THEMES: Record<EnvelopeStyle, EnvelopeTheme> = {
  "ivory-linen": {
    id: "ivory-linen",
    name: "Buttercream Linen",
    description: "Warm cotton stationery",
    paperBg: "#FFF9F1",
    paperSecondary: "#F9EFE2",
    flapBg: "#FDF4E9",
    linerBg: "#F5E7D5",
    inkColor: "#3B2624",
    mutedInk: "#856A64",
    borderColor: "#EEDFD0",
    isDark: false,
  },
  "blush-silk": {
    id: "blush-silk",
    name: "Blush Silk",
    description: "Soft rose-petal paper",
    paperBg: "#FFF2F4",
    paperSecondary: "#FCE0E5",
    flapBg: "#FFE9ED",
    linerBg: "#FAD2DA",
    inkColor: "#46232B",
    mutedInk: "#93636D",
    borderColor: "#F3CBD3",
    isDark: false,
  },
  "midnight-gold": {
    id: "midnight-gold",
    name: "Starry Velvet",
    description: "Twilight plum with gold foil",
    paperBg: "#28223A",
    paperSecondary: "#201B30",
    flapBg: "#312A47",
    linerBg: "#3B3354",
    inkColor: "#FFF5E8",
    mutedInk: "#CBBFD9",
    borderColor: "#4E436E",
    isDark: true,
  },
  "kraft-airmail": {
    id: "kraft-airmail",
    name: "Cozy Airmail",
    description: "Warm parcel with ribbon trim",
    paperBg: "#F7EBDA",
    paperSecondary: "#EEDCC3",
    flapBg: "#F2E3CD",
    linerBg: "#E6D0B1",
    inkColor: "#3D2A1E",
    mutedInk: "#826652",
    borderColor: "#DFC8A8",
    isDark: false,
    hasAirmailTrim: true,
  },
};

export const ENVELOPE_STYLE_LIST = Object.values(ENVELOPE_THEMES);

export const SEAL_OPTIONS: {
  id: SealDesign;
  label: string;
  description: string;
}[] = [
  { id: "paw", label: "Kitty Paw", description: "WishCat signature seal" },
  { id: "heart", label: "Sweet Heart", description: "Warm & affectionate" },
  { id: "star", label: "Wish Star", description: "Brightest wishes" },
  { id: "crown", label: "Little Crown", description: "For someone cherished" },
];

export const EFFECT_OPTIONS: {
  id: EffectPreset;
  label: string;
  description: string;
}[] = [
  { id: "confetti", label: "Party Confetti", description: "Joyful pastel burst" },
  { id: "hearts", label: "Floating Hearts", description: "Sweet rose & blush flutter" },
  { id: "sparkles", label: "Fairy Stardust", description: "Warm golden shimmer" },
  { id: "paws", label: "Purr & Paws", description: "Playful kitty paw pops" },
];

export const DELIVERY_NOTES = [
  "Sealed With Love",
  "A Hug in an Envelope",
  "Special Delivery",
  "Open With a Smile",
  "Made Just For You",
] as const;

export const HEARTFELT_PROMPTS: Record<Occasion, string[]> = {
  birthday: [
    "My favorite memory with you is...",
    "One thing I adore about you is...",
    "This year, I hope you always feel...",
  ],
  anniversary: [
    "My favorite chapter of us so far is...",
    "Thank you for always making me smile when...",
    "Here is to so many more mornings of...",
  ],
  love: [
    "Just in case you forgot today, I love how you...",
    "Whenever I think of you, I smile about...",
    "You make ordinary days feel magical because...",
  ],
  general: [
    "I am endlessly proud of you for...",
    "Thank you from the bottom of my heart for...",
    "Sending you the warmest hug because...",
  ],
};

interface TemplateItem {
  title: string;
  text: string;
}

const TEMPLATE_BANK: Record<Occasion, Record<string, TemplateItem[]>> = {
  birthday: {
    warm: [
      {
        title: "Warm & Joyful",
        text: "Happy Birthday, {name}! Wishing you a year brimming with quiet mornings, unforgettable adventures, and laughter that echoes long after the candles fade. So grateful to celebrate you today!",
      },
      {
        title: "Cozy Celebration",
        text: "Sending the happiest birthday wishes your way, {name}! May this new chapter bring everything you've been hoping for, plus a few wonderful surprises you didn't even know to wish for.",
      },
    ],
    funny: [
      {
        title: "Playful Roast",
        text: "Happy Birthday, {name}! I sent a carrier pigeon instead of a text because you deserve drama and elegance — also I forgot to buy a paper card. Eat an extra slice of cake for me!",
      },
      {
        title: "Cat Approved",
        text: "Dear {name}, you're officially one year wiser (and closer to adopting three more cats). Wishing you zero responsibilities and maximum birthday cake today!",
      },
    ],
    heartfelt: [
      {
        title: "Deeply Grateful",
        text: "Happy Birthday, {name}. Having you in my life makes every ordinary day brighter and warmer. Thank you for every moment of kindness, humor, and support — today is all about celebrating the wonderful person you are.",
      },
    ],
    default: [
      {
        title: "Classic Wish",
        text: "Wishing you the brightest and happiest birthday, {name}! Here's to another wonderful trip around the sun filled with health, happiness, and unforgettable memories.",
      },
    ],
  },
  anniversary: {
    warm: [
      {
        title: "Years of Joy",
        text: "Happy Anniversary, {name}! Every year together adds another favorite chapter to our story. Thank you for all the shared laughs, steady love, and everyday magic.",
      },
    ],
    heartfelt: [
      {
        title: "Timeless Bond",
        text: "Dear {name}, looking back at everything we've built together fills my heart completely. No matter how much time flies, you remain my favorite person and my safest home. Happy Anniversary!",
      },
    ],
    funny: [
      {
        title: "Still Putting Up With Me",
        text: "Happy Anniversary, {name}! Congrats on surviving another year of my terrible jokes and snack theft. Honestly, you deserve a trophy — this carrier pigeon will have to do for now!",
      },
    ],
    default: [
      {
        title: "Celebrating Us",
        text: "Happy Anniversary, {name}! Here's to celebrating where we've been and looking forward to every wonderful adventure still ahead of us.",
      },
    ],
  },
  love: {
    heartfelt: [
      {
        title: "Straight From the Heart",
        text: "Dear {name}, I just wanted to send a little reminder across the skies of how deeply loved and appreciated you are. You turn simple moments into my favorite memories.",
      },
    ],
    warm: [
      {
        title: "Just Because",
        text: "Thinking of you today, {name}. No big reason needed — just wanted this little pigeon to drop off a reminder that you mean the world to me.",
      },
    ],
    playful: [
      {
        title: "Sweet & Playful",
        text: "Special airmail for {name}: Warning — opening this letter grants unlimited hugs, extra snacks, and my undivided attention whenever you redeem it.",
      },
    ],
    default: [
      {
        title: "With All My Love",
        text: "For {name} — sending you warmth, light, and all my love today and always. You make everything better just by being you.",
      },
    ],
  },
  general: {
    inspirational: [
      {
        title: "Proud of You",
        text: "Huge congratulations, {name}! Seeing all your hard work turn into something extraordinary is truly inspiring. Keep shining — the best is only just beginning!",
      },
    ],
    warm: [
      {
        title: "Big Celebration",
        text: "Cheers to you, {name}! Sending a carrier pigeon bursting with confetti to celebrate this amazing milestone. You earned every bit of this moment!",
      },
    ],
    default: [
      {
        title: "Hooray!",
        text: "Special delivery for {name}! Wishing you huge congratulations and endless reasons to smile today. Celebrate big!",
      },
    ],
  },
};

/**
 * Returns curated starter templates tailored to occasion, tone, and receiver name.
 */
export function getWishTemplates(
  occasion: Occasion,
  tone: string,
  receiverName: string
): TemplateItem[] {
  const bank = TEMPLATE_BANK[occasion] ?? TEMPLATE_BANK.general;
  const displayName = receiverName.trim() || "Friend";
  const matched = bank[tone] ?? [];
  const fallback = bank.default ?? [];
  const combined = [...matched, ...fallback];

  return combined.slice(0, 3).map((item) => ({
    title: item.title,
    text: item.text.replaceAll("{name}", displayName),
  }));
}
