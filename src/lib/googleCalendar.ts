import type { BirthdayEvent, Occasion } from "@/types/card";
import { parseEventDateParts } from "./countdown";

interface GoogleCalendarEventItem {
  id: string;
  summary?: string;
  description?: string;
  start?: { date?: string; dateTime?: string };
  eventType?: string;
  extendedProperties?: {
    private?: Record<string, string>;
  };
}

interface GoogleCalendarListItem {
  id: string;
  summary?: string;
}

const BIRTHDAY_KEYWORDS =
  /\b(birthday|bday|b-day|anniversary|wishcat|born|turning)\b/i;

function extractNameFromSummary(summary: string): string {
  return summary
    .replace(/🎂|🎉|❤️|🕊️|🥳/g, "")
    .replace(/\(WishCat\)/gi, "")
    .replace(/'s\s+(birthday|anniversary|bday).*/i, "")
    .replace(/birthday\s*(of|for|:|-)?\s*/i, "")
    .replace(/anniversary\s*(of|for|:|-)?\s*/i, "")
    .trim() || summary.trim();
}

function inferOccasion(
  summary: string,
  privateProps?: Record<string, string>
): Occasion {
  const propOcc = privateProps?.wishcatOccasion as Occasion | undefined;
  if (
    propOcc === "birthday" ||
    propOcc === "anniversary" ||
    propOcc === "love" ||
    propOcc === "general"
  ) {
    return propOcc;
  }
  if (/anniversary/i.test(summary)) return "anniversary";
  if (/love|valentine/i.test(summary)) return "love";
  return "birthday";
}

/**
 * Reads upcoming birthday & anniversary events from the user's Google Calendar
 * (scanning both primary calendar and Google's Birthdays calendar when available).
 */
export async function listUpcomingGoogleBirthdays(
  accessToken: string
): Promise<BirthdayEvent[]> {
  const now = new Date();
  const timeMin = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  ).toISOString();
  const timeMax = new Date(
    now.getFullYear() + 1,
    now.getMonth(),
    now.getDate()
  ).toISOString();

  // Discover calendar list to check if Google's built-in Birthdays calendar exists
  const calendarIds = new Set<string>(["primary"]);
  try {
    const listRes = await fetch(
      "https://www.googleapis.com/calendar/v3/users/me/calendarList?maxResults=50",
      { headers: { Authorization: `Bearer ${accessToken}` } }
    );
    if (listRes.ok) {
      const listData = (await listRes.json()) as {
        items?: GoogleCalendarListItem[];
      };
      for (const cal of listData.items ?? []) {
        if (
          cal.id === "#contacts@group.v.calendar.google.com" ||
          /birthday/i.test(cal.summary ?? "")
        ) {
          calendarIds.add(cal.id);
        }
      }
    }
  } catch {
    // Proceed with primary calendar if calendarList lookup fails
  }

  const collected: BirthdayEvent[] = [];
  const seenKeys = new Set<string>();

  await Promise.all(
    Array.from(calendarIds).map(async (calId) => {
      try {
        const params = new URLSearchParams({
          timeMin,
          timeMax,
          singleEvents: "true",
          orderBy: "startTime",
          maxResults: "100",
        });

        const url = `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(
          calId
        )}/events?${params.toString()}`;

        const res = await fetch(url, {
          headers: { Authorization: `Bearer ${accessToken}` },
        });
        if (!res.ok) return;

        const data = (await res.json()) as {
          items?: GoogleCalendarEventItem[];
        };

        const isBirthdaysCal =
          calId.includes("#contacts@group.v.calendar.google.com") ||
          calId.toLowerCase().includes("birthday");

        for (const ev of data.items ?? []) {
          const summary = ev.summary?.trim() ?? "";
          const rawStart = ev.start?.date || ev.start?.dateTime || "";
          if (!summary || !rawStart) continue;

          const isWishCat =
            ev.extendedProperties?.private?.wishcat === "true";
          const isBirthdayType =
            ev.eventType === "birthday" ||
            isBirthdaysCal ||
            isWishCat ||
            BIRTHDAY_KEYWORDS.test(summary);

          if (!isBirthdayType) continue;

          const dateOnly = rawStart.slice(0, 10);
          const cleanName = extractNameFromSummary(summary);
          const dedupeKey = `${cleanName.toLowerCase()}-${dateOnly.slice(5)}`;
          if (seenKeys.has(dedupeKey)) continue;
          seenKeys.add(dedupeKey);

          const rawYear = ev.extendedProperties?.private?.wishcatBirthYear;
          const birthYear = rawYear ? Number(rawYear) : null;

          collected.push({
            id: `gcal-${ev.id}`,
            name: cleanName,
            date: dateOnly,
            birthYear: Number.isFinite(birthYear) ? birthYear : null,
            occasion: inferOccasion(summary, ev.extendedProperties?.private),
            source: "google",
            googleEventId: ev.id,
            notes: ev.description?.slice(0, 240),
            cardUrl: ev.extendedProperties?.private?.wishcatCardUrl,
            reminderEnabled: true,
          });
        }
      } catch {
        // Ignore single calendar failure so others still load
      }
    })
  );

  return collected;
}

/**
 * Writes an annual recurring birthday/occasion event with native Google popup
 * and email reminders into the user's primary Google Calendar.
 */
export async function createGoogleBirthdayEvent(
  accessToken: string,
  input: {
    name: string;
    date: string;
    birthYear?: number | null;
    occasion: Occasion;
    notes?: string;
    cardUrl?: string;
  }
): Promise<{ id: string; htmlLink?: string }> {
  const parts = parseEventDateParts(input.date);
  const startDate = parts
    ? `${parts.year ?? new Date().getFullYear()}-${String(parts.month).padStart(
        2,
        "0"
      )}-${String(parts.day).padStart(2, "0")}`
    : input.date.slice(0, 10);

  // Google Calendar all-day end date is exclusive (+1 day)
  const startObj = new Date(`${startDate}T00:00:00`);
  const endObj = new Date(startObj);
  endObj.setDate(endObj.getDate() + 1);
  const endDate = endObj.toISOString().slice(0, 10);

  const occasionEmoji =
    input.occasion === "birthday"
      ? "🎂"
      : input.occasion === "anniversary"
        ? "💍"
        : input.occasion === "love"
          ? "❤️"
          : "🎉";

  const occasionTitle =
    input.occasion === "birthday"
      ? "Birthday"
      : input.occasion === "anniversary"
        ? "Anniversary"
        : input.occasion === "love"
          ? "Special Day"
          : "Celebration";

  const descriptionLines = [
    input.notes?.trim() || `Remember to send a 3D WishCat Carrier Pigeon card!`,
    input.cardUrl ? `\nWishCat Card Link: ${input.cardUrl}` : "",
  ].filter(Boolean);

  const payload = {
    summary: `${occasionEmoji} ${input.name}'s ${occasionTitle} (WishCat)`,
    description: descriptionLines.join("\n"),
    start: { date: startDate },
    end: { date: endDate },
    recurrence: ["RRULE:FREQ=YEARLY"],
    reminders: {
      useDefault: false,
      overrides: [
        { method: "popup", minutes: 0 },
        { method: "email", minutes: 1440 },
      ],
    },
    extendedProperties: {
      private: {
        wishcat: "true",
        wishcatOccasion: input.occasion,
        ...(input.birthYear ? { wishcatBirthYear: String(input.birthYear) } : {}),
        ...(input.cardUrl ? { wishcatCardUrl: input.cardUrl } : {}),
      },
    },
  };

  const res = await fetch(
    "https://www.googleapis.com/calendar/v3/calendars/primary/events",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    }
  );

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Google Calendar write failed (${res.status}): ${errText}`);
  }

  return (await res.json()) as { id: string; htmlLink?: string };
}

export async function deleteGoogleBirthdayEvent(
  accessToken: string,
  eventId: string
): Promise<boolean> {
  const res = await fetch(
    `https://www.googleapis.com/calendar/v3/calendars/primary/events/${encodeURIComponent(
      eventId
    )}`,
    {
      method: "DELETE",
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );
  return res.ok || res.status === 404;
}

/**
 * Generates a zero-auth Google Calendar quick-add link with yearly recurrence.
 */
export function buildGoogleCalendarQuickAddUrl(input: {
  title: string;
  date: string;
  details?: string;
}): string {
  const clean = input.date.replace(/-/g, "").slice(0, 8);
  const startDate = clean.length === 8 ? clean : new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const y = Number(startDate.slice(0, 4));
  const m = Number(startDate.slice(4, 6)) - 1;
  const d = Number(startDate.slice(6, 8));
  const nextDay = new Date(y, m, d + 1);
  const endDate = `${nextDay.getFullYear()}${String(
    nextDay.getMonth() + 1
  ).padStart(2, "0")}${String(nextDay.getDate()).padStart(2, "0")}`;

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: input.title,
    dates: `${startDate}/${endDate}`,
    details:
      input.details ||
      "Celebration reminder created with WishCat 3D Carrier Pigeon Platform.",
    recur: "RRULE:FREQ=YEARLY",
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/**
 * Generates an RFC 5545 .ics calendar file string compatible with Google, Apple & Outlook Calendar.
 */
export function generateIcsEvent(input: {
  uid: string;
  title: string;
  date: string;
  details?: string;
}): string {
  const clean = input.date.replace(/-/g, "").slice(0, 8);
  const startDate = clean.length === 8 ? clean : new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const stamp = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//WishCat//Birthday Radar//EN",
    "BEGIN:VEVENT",
    `UID:${input.uid}@wishcat.app`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${startDate}`,
    "RRULE:FREQ=YEARLY",
    `SUMMARY:${input.title.replace(/\n/g, " ")}`,
    `DESCRIPTION:${(input.details || "WishCat Birthday Reminder").replace(/\n/g, "\\n")}`,
    "BEGIN:VALARM",
    "TRIGGER:-PT15H",
    "ACTION:DISPLAY",
    "DESCRIPTION:Birthday tomorrow — send a WishCat Carrier Pigeon card!",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}
