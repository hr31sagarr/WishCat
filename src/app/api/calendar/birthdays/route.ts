import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import {
  GOOGLE_SESSION_COOKIE,
  encryptCookiePayload,
  getGoogleOAuthConfig,
  getValidGoogleSession,
} from "@/lib/googleAuth";
import {
  createGoogleBirthdayEvent,
  deleteGoogleBirthdayEvent,
  listUpcomingGoogleBirthdays,
} from "@/lib/googleCalendar";
import { createBirthdaySchema } from "@/lib/validation";

export async function GET() {
  const { configured } = getGoogleOAuthConfig();
  if (!configured) {
    return NextResponse.json(
      { configured: false, connected: false, events: [] },
      { status: 200 }
    );
  }

  const cookieStore = await cookies();
  const { session, refreshed } = await getValidGoogleSession(cookieStore);
  if (!session) {
    return NextResponse.json(
      { configured: true, connected: false, events: [] },
      { status: 200 }
    );
  }

  try {
    const events = await listUpcomingGoogleBirthdays(session.access_token);
    const res = NextResponse.json({
      configured: true,
      connected: true,
      email: session.email ?? null,
      events,
    });

    if (refreshed) {
      res.cookies.set(GOOGLE_SESSION_COOKIE, encryptCookiePayload(session), {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 24 * 30,
      });
    }

    return res;
  } catch (err) {
    console.error("Failed reading Google Calendar:", err);
    return NextResponse.json(
      { error: "Unable to read Google Calendar events right now." },
      { status: 502 }
    );
  }
}

export async function POST(req: NextRequest) {
  const { configured } = getGoogleOAuthConfig();
  if (!configured) {
    return NextResponse.json(
      { error: "Google Calendar OAuth is not configured on this server." },
      { status: 503 }
    );
  }

  const cookieStore = await cookies();
  const { session } = await getValidGoogleSession(cookieStore);
  if (!session) {
    return NextResponse.json(
      { error: "Connect your Google account first to write calendar events." },
      { status: 401 }
    );
  }

  try {
    const body: unknown = await req.json();
    const parsed = createBirthdaySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Invalid birthday event details",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const created = await createGoogleBirthdayEvent(
      session.access_token,
      parsed.data
    );

    return NextResponse.json(
      {
        success: true,
        googleEventId: created.id,
        htmlLink: created.htmlLink,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Google Calendar write error:", err);
    return NextResponse.json(
      { error: "Could not save birthday to Google Calendar." },
      { status: 502 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const eventId = req.nextUrl.searchParams.get("eventId")?.trim();
  if (!eventId) {
    return NextResponse.json({ error: "eventId is required" }, { status: 400 });
  }

  const cookieStore = await cookies();
  const { session } = await getValidGoogleSession(cookieStore);
  if (!session) {
    return NextResponse.json({ error: "Not connected" }, { status: 401 });
  }

  const deleted = await deleteGoogleBirthdayEvent(session.access_token, eventId);
  return NextResponse.json({ success: deleted });
}
