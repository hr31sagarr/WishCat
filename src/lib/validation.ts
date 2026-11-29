import { z } from "zod";

export const createCardSchema = z.object({
  receiver_name: z.string().min(1, "Name is required"),
  age_or_years: z.number().int().min(1).optional(),
  message: z.string().min(1, "Message is required"),
  occasion: z.enum(["birthday", "anniversary", "love", "general"]),
  tone: z.string().optional(),
  photo_base64: z.string().optional(),
  photo_base64_list: z.array(z.string()).optional(),
  sender_name: z.string().optional(),
  theme_color: z.string().optional(),
});

export type CreateCardInput = z.infer<typeof createCardSchema>;
