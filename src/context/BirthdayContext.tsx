"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import {
  buildSampleBirthdays,
  calculateTurningAge,
  getDaysUntilDate,
  getNextAnnualOccurrence,
} from "@/lib/countdown";
import type { BirthdayEvent, Occasion } from "@/types/card";

const LOCAL_BIRTHDAYS_KEY = "wishcat_birthdays_v1";
const DEMO_FLAG_KEY = "wishcat_demo_birthdays_v1";
const STORE_EVENT = "wishcat-birthdays-changed";

export interface EnrichedBirthdayEvent extends BirthdayEvent {
  daysUntil: number;
  nextDate: Date;
  turningAge: number | null;
  isToday: boolean;
  isTomorrow: boolean;
}

export interface GoogleCalendarStatus {
  configured: boolean;
  connected: boolean;
  email: string | null;
  loading: boolean;
  error: string | null;
}

interface AddBirthdayInput {
  name: string;
  date: string;
  birthYear?: number | null;
  occasion: Occasion;
  notes?: string;
  cardUrl?: string;
  syncToGoogle?: boolean;
}

interface BirthdayContextValue {
  events: EnrichedBirthdayEvent[];
  todayEvents: EnrichedBirthdayEvent[];
  upcomingSoonEvents: EnrichedBirthdayEvent[];
  googleStatus: GoogleCalendarStatus;
  demoMode: boolean;
  toggleDemoMode: () => void;
  refreshGoogleCalendar: () => Promise<void>;
  disconnectGoogle: () => Promise<void>;
  addBirthday: (
    input: AddBirthdayInput
  ) => Promise<{ savedLocally: boolean; syncedToGoogle: boolean; error?: string }>;
  removeBirthday: (id: string, googleEventId?: string) => Promise<void>;
}

function subscribeStorage(cb: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", cb);
  window.addEventListener(STORE_EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(STORE_EVENT, cb);
  };
}

function getLocalBirthdaysRaw(): string {
  if (typeof window === "undefined") return "[]";
  try {
    return localStorage.getItem(LOCAL_BIRTHDAYS_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function getDemoFlagSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem(DEMO_FLAG_KEY) === "1";
  } catch {
    return false;
  }
}

function notifyStoreChanged() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(STORE_EVENT));
  }
}

const BirthdayContext = createContext<BirthdayContextValue | null>(null);

export function BirthdayProvider({ children }: { children: React.ReactNode }) {
  const rawLocal = useSyncExternalStore(
    subscribeStorage,
    getLocalBirthdaysRaw,
    () => "[]"
  );
  const demoMode = useSyncExternalStore(
    subscribeStorage,
    getDemoFlagSnapshot,
    () => false
  );

  const [googleEvents, setGoogleEvents] = useState<BirthdayEvent[]>([]);
  const [googleStatus, setGoogleStatus] = useState<GoogleCalendarStatus>({
    configured: false,
    connected: false,
    email: null,
    loading: true,
    error: null,
  });

  const localEvents = useMemo<BirthdayEvent[]>(() => {
    try {
      const parsed = JSON.parse(rawLocal) as unknown;
      return Array.isArray(parsed) ? (parsed as BirthdayEvent[]) : [];
    } catch {
      return [];
    }
  }, [rawLocal]);

  const refreshGoogleCalendar = useCallback(async () => {
    setGoogleStatus((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const res = await fetch("/api/calendar/birthdays", { cache: "no-store" });
      if (!res.ok) {
        const errData = (await res.json().catch(() => ({}))) as {
          error?: string;
        };
        setGoogleStatus((prev) => ({
          ...prev,
          loading: false,
          error: errData.error ?? "Could not fetch Google Calendar events.",
        }));
        return;
      }

      const data = (await res.json()) as {
        configured?: boolean;
        connected?: boolean;
        email?: string | null;
        events?: BirthdayEvent[];
      };

      setGoogleStatus({
        configured: Boolean(data.configured),
        connected: Boolean(data.connected),
        email: data.email ?? null,
        loading: false,
        error: null,
      });
      setGoogleEvents(Array.isArray(data.events) ? data.events : []);
    } catch {
      setGoogleStatus((prev) => ({
        ...prev,
        loading: false,
        error: "Network error checking Google Calendar status.",
      }));
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/calendar/birthdays", { cache: "no-store" })
      .then(async (res) => {
        if (!active) return;
        if (!res.ok) {
          setGoogleStatus((prev) => ({ ...prev, loading: false }));
          return;
        }
        const data = (await res.json()) as {
          configured?: boolean;
          connected?: boolean;
          email?: string | null;
          events?: BirthdayEvent[];
        };
        if (!active) return;
        setGoogleStatus({
          configured: Boolean(data.configured),
          connected: Boolean(data.connected),
          email: data.email ?? null,
          loading: false,
          error: null,
        });
        setGoogleEvents(Array.isArray(data.events) ? data.events : []);
      })
      .catch(() => {
        if (active) {
          setGoogleStatus((prev) => ({ ...prev, loading: false }));
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const disconnectGoogle = useCallback(async () => {
    try {
      await fetch("/api/auth/google/status", { method: "DELETE" });
    } finally {
      setGoogleEvents([]);
      setGoogleStatus((prev) => ({
        ...prev,
        connected: false,
        email: null,
      }));
    }
  }, []);

  const toggleDemoMode = useCallback(() => {
    if (typeof window === "undefined") return;
    const current = getDemoFlagSnapshot();
    try {
      localStorage.setItem(DEMO_FLAG_KEY, current ? "0" : "1");
      notifyStoreChanged();
    } catch {}
  }, []);

  const addBirthday = useCallback(
    async (input: AddBirthdayInput) => {
      const localId = `local-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const entry: BirthdayEvent = {
        id: localId,
        name: input.name.trim(),
        date: input.date,
        birthYear: input.birthYear ?? null,
        occasion: input.occasion,
        source: "local",
        notes: input.notes?.trim() || undefined,
        cardUrl: input.cardUrl || undefined,
        reminderEnabled: true,
      };

      const updatedLocal = [...localEvents, entry];
      try {
        localStorage.setItem(LOCAL_BIRTHDAYS_KEY, JSON.stringify(updatedLocal));
        notifyStoreChanged();
      } catch {
        return {
          savedLocally: false,
          syncedToGoogle: false,
          error: "Could not save locally.",
        };
      }

      if (input.syncToGoogle && googleStatus.connected) {
        try {
          const res = await fetch("/api/calendar/birthdays", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: entry.name,
              date: entry.date,
              birthYear: entry.birthYear,
              occasion: entry.occasion,
              notes: entry.notes,
              cardUrl: entry.cardUrl,
            }),
          });

          if (res.ok) {
            await refreshGoogleCalendar();
            return { savedLocally: true, syncedToGoogle: true };
          }
          const err = (await res.json().catch(() => ({}))) as { error?: string };
          return {
            savedLocally: true,
            syncedToGoogle: false,
            error: err.error ?? "Saved locally, but Google Calendar sync failed.",
          };
        } catch {
          return {
            savedLocally: true,
            syncedToGoogle: false,
            error: "Saved locally, but could not reach Google Calendar.",
          };
        }
      }

      return { savedLocally: true, syncedToGoogle: false };
    },
    [localEvents, googleStatus.connected, refreshGoogleCalendar]
  );

  const removeBirthday = useCallback(
    async (id: string, googleEventId?: string) => {
      if (id.startsWith("local-")) {
        const filtered = localEvents.filter((e) => e.id !== id);
        try {
          localStorage.setItem(LOCAL_BIRTHDAYS_KEY, JSON.stringify(filtered));
          notifyStoreChanged();
        } catch {}
      }

      if (googleEventId && googleStatus.connected) {
        try {
          await fetch(
            `/api/calendar/birthdays?eventId=${encodeURIComponent(googleEventId)}`,
            { method: "DELETE" }
          );
          await refreshGoogleCalendar();
        } catch {}
      }
    },
    [localEvents, googleStatus.connected, refreshGoogleCalendar]
  );

  const events = useMemo<EnrichedBirthdayEvent[]>(() => {
    const now = new Date();
    const combined: BirthdayEvent[] = [
      ...googleEvents,
      ...localEvents,
      ...(demoMode ? buildSampleBirthdays(now) : []),
    ];

    const deduped: BirthdayEvent[] = [];
    const seen = new Set<string>();

    for (const ev of combined) {
      const md = ev.date.length >= 10 ? ev.date.slice(5, 10) : ev.date;
      const key = `${ev.name.toLowerCase().trim()}-${md}`;
      if (seen.has(key)) continue;
      seen.add(key);
      deduped.push(ev);
    }

    return deduped
      .map((ev) => {
        const nextDate = getNextAnnualOccurrence(ev.date, now) ?? now;
        const daysUntil = getDaysUntilDate(ev.date, now);
        const turningAge = calculateTurningAge(ev.birthYear, nextDate);

        return {
          ...ev,
          daysUntil,
          nextDate,
          turningAge,
          isToday: daysUntil === 0,
          isTomorrow: daysUntil === 1,
        };
      })
      .sort((a, b) => a.daysUntil - b.daysUntil);
  }, [googleEvents, localEvents, demoMode]);

  const todayEvents = useMemo(
    () => events.filter((e) => e.isToday),
    [events]
  );
  const upcomingSoonEvents = useMemo(
    () => events.filter((e) => e.daysUntil > 0 && e.daysUntil <= 7),
    [events]
  );

  return (
    <BirthdayContext.Provider
      value={{
        events,
        todayEvents,
        upcomingSoonEvents,
        googleStatus,
        demoMode,
        toggleDemoMode,
        refreshGoogleCalendar,
        disconnectGoogle,
        addBirthday,
        removeBirthday,
      }}
    >
      {children}
    </BirthdayContext.Provider>
  );
}

export function useBirthdays() {
  const ctx = useContext(BirthdayContext);
  if (!ctx) {
    throw new Error("useBirthdays must be used within BirthdayProvider");
  }
  return ctx;
}
