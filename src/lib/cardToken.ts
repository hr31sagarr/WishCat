// Encode/decode card data as a compact base64url token for ?d= URL fallback
// Uses JSON stringify/parse with btoa/atob (browser + Node 16+ safe)

export function encodeCardToken(data: Record<string, unknown>): string {
  const json = JSON.stringify(data);
  // btoa is available in Next.js edge/server environments
  if (typeof Buffer !== "undefined") {
    return Buffer.from(json, "utf-8")
      .toString("base64")
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "");
  }
  return btoa(json).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function decodeCardToken(token: string): Record<string, unknown> | null {
  try {
    // Convert base64url back to base64
    const base64 = token.replace(/-/g, "+").replace(/_/g, "/");
    let json: string;
    if (typeof Buffer !== "undefined") {
      json = Buffer.from(base64, "base64").toString("utf-8");
    } else {
      json = atob(base64);
    }
    return JSON.parse(json) as Record<string, unknown>;
  } catch {
    return null;
  }
}
