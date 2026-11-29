import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  "https://kgkwvrtdksbrllynjdoz.supabase.co";

const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "sb_publishable_6SmEzcKU8cTqeD88UHOZAQ_0aouS5qr";

export const supabase = createClient(supabaseUrl, supabaseKey);
