import type { BirthdayEvent } from "@/types/card";

export interface CountdownParts {
  totalMs: number;
  isReached: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

/**
 * Parses an ISO date or MM-DD string into year (optional), month (1-12), day (1-31),
 * and optional explicit time components.
 */
export function parseEventDateParts(dateStr: string): {
  year: number | null;
  month: number;
  day: number;
  hasExplicitTime: boolean;
  hours: number;
  minutes: number;
} | null {
  const trimmed = dateStr.trim();
  if (!trimmed) return null;

  // Match MM-DD
  const mdMatch = trimmed.match(/^(\d{1,2})-(\d{1,2})$/);
  if (mdMatch) {
    const month = Number(mdMatch[1]);
    const day = Number(mdMatch[2]);
    if (month < 1 || month > 12 || day < 1 || day > 31) return null;
    return {
      year: null,
      month,
      day,
      hasExplicitTime: false,
      hours: 0,
      minutes: 0,
    };
  }

  // Match YYYY-MM-DD or YYYY-MM-DDTHH:mm(:ss)
  const fullMatch = trimmed.match(
    /^(\d{4})-(\d{1,2})-(\d{1,2})(?:[T ](\d{1,2}):(\d{2}))?/
  );
  if (fullMatch) {
    const year = Number(fullMatch[1]);
    const month = Number(fullMatch[2]);
    const day = Number(fullMatch[3]);
    const hasExplicitTime = Boolean(fullMatch[4]);
    const hours = fullMatch[4] ? Number(fullMatch[4]) : 0;
    const minutes = fullMatch[5] ? Number(fullMatch[5]) : 0;
    if (month < 1 || month > 12 || day < 1 || day > 31) return null;
    return { year, month, day, hasExplicitTime, hours, minutes };
  }

  const parsed = new Date(trimmed);
  if (Number.isNaN(parsed.getTime())) return null;
  return {
    year: parsed.getFullYear(),
    month: parsed.getMonth() + 1,
    day: parsed.getDate(),
    hasExplicitTime: trimmed.includes("T") || trimmed.includes(":"),
    hours: parsed.getHours(),
    minutes: parsed.getMinutes(),
  };
}

function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function makeSafeDate(
  year: number,
  month: number,
  day: number,
  hours = 0,
  minutes = 0
): Date {
  const safeDay = month === 2 && day === 29 && !isLeapYear(year) ? 28 : day;
  return new Date(year, month - 1, safeDay, hours, minutes, 0, 0);
}

/**
 * Returns the next upcoming annual occurrence for a birthday or anniversary.
 * If the celebration falls on today's calendar date, returns today's start-of-day.
 */
export function getNextAnnualOccurrence(
  dateStr: string,
  now = new Date()
): Date | null {
  const parts = parseEventDateParts(dateStr);
  if (!parts) return null;

  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let candidate = makeSafeDate(now.getFullYear(), parts.month, parts.day);

  if (candidate.getTime() < todayStart.getTime()) {
    candidate = makeSafeDate(now.getFullYear() + 1, parts.month, parts.day);
  }
  return candidate;
}

/**
 * Resolves the exact target Date for a card countdown / time-capsule lock.
 * Future full dates target the exact date/time; annual dates target next occurrence.
 */
export function getCardTargetDate(
  dateStr: string,
  now = new Date()
): Date | null {
  const parts = parseEventDateParts(dateStr);
  if (!parts) return null;

  if (parts.year !== null) {
    const exact = makeSafeDate(
      parts.year,
      parts.month,
      parts.day,
      parts.hours,
      parts.minutes
    );
    if (exact.getTime() >= now.getTime() - 24 * 60 * 60 * 1000) {
      return exact;
    }
  }

  return getNextAnnualOccurrence(dateStr, now);
}

/**
 * Returns whole calendar days until the next annual occurrence (0 = today, 1 = tomorrow).
 */
export function getDaysUntilDate(dateStr: string, now = new Date()): number {
  const next = getNextAnnualOccurrence(dateStr, now);
  if (!next) return 999;

  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffMs = next.getTime() - todayStart.getTime();
  return Math.max(0, Math.round(diffMs / (1000 * 60 * 60 * 24)));
}

/**
 * Breaks down remaining milliseconds into Days, Hours, Minutes, Seconds.
 */
export function getCountdownParts(
  target: Date,
  now = new Date()
): CountdownParts {
  const diff = target.getTime() - now.getTime();
  if (diff <= 0) {
    return {
      totalMs: 0,
      isReached: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    totalMs: diff,
    isReached: false,
    days,
    hours,
    minutes,
    seconds,
  };
}

export function calculateTurningAge(
  birthYear: number | null | undefined,
  nextDate: Date | null
): number | null {
  if (!birthYear || !nextDate) return null;
  const diff = nextDate.getFullYear() - birthYear;
  return diff >= 1 && diff <= 150 ? diff : null;
}

export function formatBirthdayLabel(dateStr: string): string {
  const parts = parseEventDateParts(dateStr);
  if (!parts) return dateStr;
  const dummy = makeSafeDate(parts.year ?? 2026, parts.month, parts.day);
  return dummy.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export function toMonthDayIso(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/**
 * Generates sample birthdays relative to the current date so demo testing
 * always shows Today's Birthday notification + active live countdowns.
 */
export function buildSampleBirthdays(now = new Date()): BirthdayEvent[] {
  const addDays = (offset: number) => {
    const d = new Date(now);
    d.setDate(d.getDate() + offset);
    return toMonthDayIso(d);
  };

  return [
    {
      id: "demo-today",
      name: "Priya Sharma",
      date: addDays(0),
      birthYear: now.getFullYear() - 24,
      occasion: "birthday",
      source: "demo",
      notes: "Loves matcha & ginger cats — send her a 3D pigeon card today!",
      reminderEnabled: true,
    },
    {
      id: "demo-tomorrow",
      name: "Marcus Chen",
      date: addDays(1),
      birthYear: now.getFullYear() - 28,
      occasion: "birthday",
      source: "demo",
      notes: "Milestone late-20s celebration",
      reminderEnabled: true,
    },
    {
      id: "demo-week",
      name: "Sofia & Liam",
      date: addDays(5),
      birthYear: now.getFullYear() - 3,
      occasion: "anniversary",
      source: "demo",
      notes: "3rd Anniversary dinner surprise",
      reminderEnabled: true,
    },
    {
      id: "demo-month",
      name: "Elena Rostova",
      date: addDays(16),
      birthYear: now.getFullYear() - 22,
      occasion: "birthday",
      source: "demo",
      notes: "Schedule a midnight time-capsule card",
      reminderEnabled: true,
    },
  ];
}
