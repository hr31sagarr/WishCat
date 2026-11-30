const DEFAULT_SUPABASE_URL = "https://kgkwvrtdksbrllynjdoz.supabase.co";
const DEFAULT_SUPABASE_KEY = "sb_publishable_6SmEzcKU8cTqeD88UHOZAQ_0aouS5qr";

function nonEmpty(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

/**
 * Resolves the Supabase URL and public API key from environment variables,
 * falling back to project defaults when unset, empty, or malformed.
 */
export function getSupabaseConfig(): { url: string; key: string } {
  const rawUrl = nonEmpty(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const url =
    rawUrl && /^https?:\/\//i.test(rawUrl) ? rawUrl : DEFAULT_SUPABASE_URL;

  const key =
    nonEmpty(process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) ??
    nonEmpty(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) ??
    DEFAULT_SUPABASE_KEY;

  return { url, key };
}
