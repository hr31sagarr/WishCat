import { CatCharacter, FrameOption, Occasion, Relation, Tone } from "@/types/card";

export const OCCASIONS: { id: Occasion; label: string; icon: string; description: string }[] = [
  {
    id: "birthday",
    label: "Birthday",
    icon: "🎂",
    description: "Celebrate another lap around the sun with furry sass & joy",
  },
  {
    id: "anniversary",
    label: "Anniversary",
    icon: "💖",
    description: "Honor love, patience, and surviving years together",
  },
];

export const TONES: { id: Tone; label: string; emoji: string; description: string }[] = [
  {
    id: "funny",
    label: "Funny",
    emoji: "😹",
    description: "Silly, playful cat antics & laugh-out-loud humor",
  },
  {
    id: "emotional",
    label: "Heartfelt",
    emoji: "🥹",
    description: "Warm, sweet purrs and affectionate bonding",
  },
  {
    id: "roast",
    label: "Savage Roast",
    emoji: "😼",
    description: "Deadpan shade, dry burns, and playful mocking",
  },
];

export const RELATIONS: { id: Relation; label: string }[] = [
  { id: "friend", label: "Friend" },
  { id: "partner", label: "Partner / Spouse" },
  { id: "parent", label: "Parent" },
  { id: "sibling", label: "Sibling" },
  { id: "colleague", label: "Colleague / Boss" },
];

export const CAT_CHARACTERS: CatCharacter[] = [
  {
    id: "judging",
    name: "Lord Whiskerfield",
    tagline: "The Judging Cat",
    description: "Arched eyebrow, unimpressed stares, and sarcastic paw taps.",
    bestFor: "Deadpan burns, roasts, and brutally honest love.",
    accentColor: "#f59e0b",
    themeColor: "from-amber-500/20 to-stone-800/40",
  },
  {
    id: "party",
    name: "Sir Bouncelot",
    tagline: "The Party Cat",
    description: "Festive hat, high-voltage dance moves, and pure joyful chaos.",
    bestFor: "Upbeat energy, loud cheers, and unforgettable milestones.",
    accentColor: "#ec4899",
    themeColor: "from-pink-500/20 to-purple-600/30",
  },
  {
    id: "sleepy",
    name: "Noodle the Calico",
    tagline: "The Sleepy Cat",
    description: "Snores soft 'Zzz's, yawns, and stretches awake just for you.",
    bestFor: "Cozy vibes, sentimental moments, and tender wishes.",
    accentColor: "#06b6d4",
    themeColor: "from-cyan-500/20 to-indigo-600/30",
  },
];

export const FRAME_OPTIONS: FrameOption[] = [
  {
    id: "polaroid",
    name: "Retro Polaroid",
    description: "Classic vintage white card with tape effect & handwritten vibe",
    previewClass: "border-8 border-white bg-white shadow-xl text-neutral-800",
  },
  {
    id: "neon",
    name: "Cyber Neon",
    description: "Electric glow with pulsed gradient borders",
    previewClass: "border-2 border-fuchsia-500 shadow-[0_0_20px_rgba(217,70,239,0.5)] bg-slate-950 text-white",
  },
  {
    id: "sparkle",
    name: "Golden Sparkle",
    description: "Gilded ribbon trim with floating golden stardust",
    previewClass: "border-4 border-amber-300 bg-gradient-to-br from-amber-50 to-orange-50 text-amber-950 shadow-lg",
  },
  {
    id: "floral",
    name: "Pastel Blossom",
    description: "Soft garden florals with dreamy peach & rose hues",
    previewClass: "border-4 border-rose-200 bg-gradient-to-br from-rose-50 to-pink-100 text-rose-950 shadow-md",
  },
];
