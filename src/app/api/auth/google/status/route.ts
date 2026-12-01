import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  GOOGLE_SESSION_COOKIE,
  encryptCookiePayload,
  getGoogleOAuthConfig,
  getValidGoogleSession,
} from "@/lib/googleAuth";

export async function GET() {
  const { configured } = getGoogleOAuthConfig();
  const cookieStore = await cookies();
  const { session, refreshed } = await getValidGoogleSession(cookieStore);

  const res = NextResponse.json({
    configured,
    connected: Boolean(session),
    email: session?.email ?? null,
    name: session?.name ?? null,
  });

  if (refreshed && session) {
    res.cookies.set(GOOGLE_SESSION_COOKIE, encryptCookiePayload(session), {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });
  }

  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ disconnected: true });
  res.cookies.delete(GOOGLE_SESSION_COOKIE);
  return res;
}
