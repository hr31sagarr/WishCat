import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import {
  GOOGLE_SESSION_COOKIE,
  GOOGLE_STATE_COOKIE,
  encryptCookiePayload,
  exchangeGoogleCode,
} from "@/lib/googleAuth";

export async function GET(req: NextRequest) {
  const origin = req.nextUrl.origin;
  const code = req.nextUrl.searchParams.get("code");
  const state = req.nextUrl.searchParams.get("state");
  const oauthError = req.nextUrl.searchParams.get("error");

  const cookieStore = await cookies();
  const expectedState = cookieStore.get(GOOGLE_STATE_COOKIE)?.value;

  if (oauthError) {
    return NextResponse.redirect(
      `${origin}/countdowns?gcal_error=${encodeURIComponent(oauthError)}`
    );
  }

  if (!code || !state || !expectedState || state !== expectedState) {
    return NextResponse.redirect(
      `${origin}/countdowns?gcal_error=invalid_oauth_state`
    );
  }

  const redirectUri = `${origin}/api/auth/google/callback`;
  const session = await exchangeGoogleCode(code, redirectUri);

  if (!session) {
    return NextResponse.redirect(
      `${origin}/countdowns?gcal_error=token_exchange_failed`
    );
  }

  const encrypted = encryptCookiePayload(session);
  const response = NextResponse.redirect(`${origin}/countdowns?gcal=connected`);

  response.cookies.delete(GOOGLE_STATE_COOKIE);
  response.cookies.set(GOOGLE_SESSION_COOKIE, encrypted, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });

  return response;
}
