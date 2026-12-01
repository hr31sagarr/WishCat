import crypto from "node:crypto";
import type { ReadonlyRequestCookies } from "next/dist/server/web/spec-extension/adapters/request-cookies";

export const GOOGLE_SESSION_COOKIE = "wishcat_gcal_session";
export const GOOGLE_STATE_COOKIE = "wishcat_gcal_state";

export interface GoogleSessionData {
  access_token: string;
  refresh_token?: string;
  expires_at: number;
  email?: string;
  name?: string;
}

const GOOGLE_SCOPES = [
  "openid",
  "email",
  "profile",
  "https://www.googleapis.com/auth/calendar.events",
  "https://www.googleapis.com/auth/calendar.readonly",
].join(" ");

export function getGoogleOAuthConfig() {
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim() || "";
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim() || "";
  return {
    clientId,
    clientSecret,
    configured: Boolean(clientId && clientSecret),
  };
}

function getCookieSecretKey(): Buffer {
  const raw =
    process.env.OAUTH_COOKIE_SECRET?.trim() ||
    process.env.CRON_SECRET?.trim() ||
    process.env.GOOGLE_CLIENT_SECRET?.trim() ||
    "wishcat-dev-fallback-secret-key-change-me";
  return crypto.createHash("sha256").update(raw).digest();
}

export function encryptCookiePayload(payload: object): string {
  const key = getCookieSecretKey();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const json = JSON.stringify(payload);
  const encrypted = Buffer.concat([
    cipher.update(json, "utf8"),
    cipher.final(),
  ]);
  const tag = cipher.getAuthTag();
  return Buffer.concat([iv, tag, encrypted]).toString("base64url");
}

export function decryptCookiePayload<T>(token: string): T | null {
  try {
    const raw = Buffer.from(token, "base64url");
    if (raw.length < 29) return null;
    const iv = raw.subarray(0, 12);
    const tag = raw.subarray(12, 28);
    const data = raw.subarray(28);
    const key = getCookieSecretKey();
    const decipher = crypto.createDecipheriv("aes-256-gcm", key, iv);
    decipher.setAuthTag(tag);
    const decrypted = Buffer.concat([decipher.update(data), decipher.final()]);
    return JSON.parse(decrypted.toString("utf8")) as T;
  } catch {
    return null;
  }
}

export function buildGoogleAuthUrl(redirectUri: string, state: string): string {
  const { clientId } = getGoogleOAuthConfig();
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: "code",
    scope: GOOGLE_SCOPES,
    access_type: "offline",
    prompt: "consent",
    include_granted_scopes: "true",
    state,
  });
  return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
}

export async function exchangeGoogleCode(
  code: string,
  redirectUri: string
): Promise<GoogleSessionData | null> {
  const { clientId, clientSecret, configured } = getGoogleOAuthConfig();
  if (!configured) return null;

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: clientId,
      client_secret: clientSecret,
      redirect_uri: redirectUri,
      grant_type: "authorization_code",
    }),
  });

  if (!res.ok) return null;

  const data = (await res.json()) as {
    access_token?: string;
    refresh_token?: string;
    expires_in?: number;
  };

  if (!data.access_token) return null;

  const profile = await fetchGoogleProfile(data.access_token);

  return {
    access_token: data.access_token,
    refresh_token: data.refresh_token,
    expires_at: Date.now() + (data.expires_in ?? 3600) * 1000,
    email: profile?.email,
    name: profile?.name,
  };
}

export async function refreshGoogleAccessToken(
  session: GoogleSessionData
): Promise<GoogleSessionData | null> {
  const { clientId, clientSecret, configured } = getGoogleOAuthConfig();
  if (!configured || !session.refresh_token) return null;

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      refresh_token: session.refresh_token,
      client_id: clientId,
      client_secret: clientSecret,
      grant_type: "refresh_token",
    }),
  });

  if (!res.ok) return null;
  const data = (await res.json()) as {
    access_token?: string;
    expires_in?: number;
  };
  if (!data.access_token) return null;

  return {
    ...session,
    access_token: data.access_token,
    expires_at: Date.now() + (data.expires_in ?? 3600) * 1000,
  };
}

async function fetchGoogleProfile(
  accessToken: string
): Promise<{ email?: string; name?: string } | null> {
  try {
    const res = await fetch("https://www.googleapis.com/oauth2/v2/userinfo", {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    if (!res.ok) return null;
    return (await res.json()) as { email?: string; name?: string };
  } catch {
    return null;
  }
}

export async function getValidGoogleSession(
  cookieStore: ReadonlyRequestCookies
): Promise<{ session: GoogleSessionData | null; refreshed: boolean }> {
  const rawCookie = cookieStore.get(GOOGLE_SESSION_COOKIE)?.value;
  if (!rawCookie) return { session: null, refreshed: false };

  const parsed = decryptCookiePayload<GoogleSessionData>(rawCookie);
  if (!parsed || !parsed.access_token) {
    return { session: null, refreshed: false };
  }

  // Refresh 2 minutes prior to expiration
  if (Date.now() < parsed.expires_at - 120_000) {
    return { session: parsed, refreshed: false };
  }

  const updated = await refreshGoogleAccessToken(parsed);
  return { session: updated, refreshed: Boolean(updated) };
}
