import { z } from "zod";

const dataUrlImageRegex =
  /^data:image\/(png|jpeg|jpg|webp|gif|avif);base64,[A-Za-z0-9+/=]+$/i;

const cardStyleSchema = z
  .object({
    envelopeStyle: z
      .enum(["ivory-linen", "blush-silk", "midnight-gold", "kraft-airmail"])
      .optional(),
    sealDesign: z.enum(["paw", "heart", "star", "crown"]).optional(),
    effectPreset: z
      .enum(["confetti", "hearts", "sparkles", "paws"])
      .optional(),
    deliveryNote: z.string().trim().max(48).optional(),
    showInteractiveWidget: z.boolean().optional(),
    photoCaptions: z.array(z.string().trim().max(120)).max(10).optional(),
    eventDate: z.string().trim().max(40).optional(),
    countdownLock: z.boolean().optional(),
    soundVibe: z.enum(["chimes", "musicbox", "party", "silent"]).optional(),
  })
  .optional();

export const createCardSchema = z.object({
  receiver_name: z
    .string()
    .trim()
    .min(1, "Recipient name is required")
    .max(80, "Recipient name must be 80 characters or fewer"),
  age_or_years: z.number().int().min(1).max(150).optional(),
  message: z
    .string()
    .trim()
    .min(1, "Message is required")
    .max(4000, "Message must be 4,000 characters or fewer"),
  occasion: z.enum(["birthday", "anniversary", "love", "general"]),
  tone: z.string().trim().max(40).optional(),
  photo_base64: z
    .string()
    .regex(dataUrlImageRegex, "Invalid image data format")
    .optional(),
  photo_base64_list: z
    .array(z.string().regex(dataUrlImageRegex, "Invalid image data format"))
    .max(10, "You can attach up to 10 photos")
    .optional(),
  sender_name: z.string().trim().max(80).optional(),
  theme_color: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/, "Invalid theme color")
    .optional(),
  card_style: cardStyleSchema,
});

export const cardReactionSchema = z.object({
  emoji: z.string().trim().min(1).max(12),
  label: z.string().trim().min(1).max(40),
  note: z.string().trim().max(160).optional(),
  author: z.string().trim().max(60).optional(),
});

export const createBirthdaySchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(80),
  date: z.string().trim().min(4, "Date is required").max(20),
  birthYear: z.number().int().min(1900).max(2100).nullable().optional(),
  occasion: z.enum(["birthday", "anniversary", "love", "general"]).default("birthday"),
  notes: z.string().trim().max(240).optional(),
  cardUrl: z.string().trim().max(400).optional(),
});

export type CreateCardInput = z.infer<typeof createCardSchema>;
export type CardReactionInput = z.infer<typeof cardReactionSchema>;
export type CreateBirthdayInput = z.infer<typeof createBirthdaySchema>;
