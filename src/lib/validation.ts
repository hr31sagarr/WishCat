import { z } from "zod";

const base64ImageSchema = z
  .string()
  .refine(
    (val) => /^data:image\/(jpeg|jpg|png|webp);base64,/.test(val),
    { message: "Photo must be a valid JPG, PNG, or WebP image" }
  )
  .refine(
    (val) => val.length < 800000,
    { message: "Each compressed photo must be under 500 KB" }
  );

export const createCardSchema = z.object({
  occasion: z.enum(["birthday", "anniversary"], {
    message: "Please select Birthday or Anniversary",
  }),
  receiver_name: z
    .string()
    .trim()
    .min(1, "Receiver name is required")
    .max(60, "Name cannot exceed 60 characters"),
  relation: z.enum(["friend", "partner", "parent", "sibling", "colleague"], {
    message: "Please select your relation",
  }),
  age_or_years: z
    .number()
    .int()
    .min(1, "Must be at least 1")
    .max(120, "Must be under 120")
    .nullable()
    .optional(),
  birthday_date: z.string().nullable().optional(),
  message: z
    .string()
    .trim()
    .min(5, "Wish message must be at least 5 characters")
    .max(500, "Wish message cannot exceed 500 characters"),
  tone: z.enum(["funny", "emotional", "roast"], {
    message: "Please pick a tone",
  }),
  cat_id: z.enum(["judging", "party", "sleepy"], {
    message: "Please choose a cat character",
  }),
  frame_id: z.enum(["polaroid", "neon", "sparkle", "floral"], {
    message: "Please choose a frame style",
  }),
  photo_base64: base64ImageSchema.nullable().optional(),
  photo_base64_list: z
    .array(base64ImageSchema)
    .max(6, "You can upload up to 6 photos")
    .optional()
    .default([]),
});

export type CreateCardSchema = z.infer<typeof createCardSchema>;
