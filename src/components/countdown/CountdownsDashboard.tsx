"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CalendarHeart,
  CalendarPlus,
  Check,
  Download,
  ExternalLink,
  Heart,
  Plus,
  RefreshCw,
  Trash2,
  Unplug,
} from "lucide-react";
import { useBirthdays } from "@/context/BirthdayContext";
import { formatBirthdayLabel } from "@/lib/countdown";
import {
  buildGoogleCalendarQuickAddUrl,
  generateIcsEvent,
} from "@/lib/googleCalendar";
import type { Occasion } from "@/types/card";
import PlatformHeader from "@/components/layout/PlatformHeader";
import WishCatMascot from "@/components/mascot/WishCatMascot";
import CountdownClock from "./CountdownClock";

const ACCENT = "#EB6F82";

export default function CountdownsDashboard() {
  const {
    events,
    todayEvents,
    googleStatus,
    demoMode,
    toggleDemoMode,
    refreshGoogleCalendar,
    disconnectGoogle,
    addBirthday,
    removeBirthday,
  } = useBirthdays();

  const [filter, setFilter] = useState<"all" | "today" | "week" | "month">("all");
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [birthYear, setBirthYear] = useState("");
  const [occasion, setOccasion] = useState<Occasion>("birthday");
  const [notes, setNotes] = useState("");
  const [syncToGoogle, setSyncToGoogle] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const nextSpotlight = events[0] ?? null;

  const filteredEvents = events.filter((ev) => {
    if (filter === "today") return ev.isToday;
    if (filter === "week") return ev.daysUntil <= 7;
    if (filter === "month") return ev.daysUntil <= 30;
    return true;
  });

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !date) return;

    setSaving(true);
    setFeedback(null);

    const parsedYear = birthYear ? Number(birthYear) : null;
    const res = await addBirthday({
      name: name.trim(),
      date,
      birthYear:
        parsedYear && parsedYear >= 1900 && parsedYear <= 2100
          ? parsedYear
          : null,
      occasion,
      notes: notes.trim() || undefined,
      syncToGoogle: googleStatus.connected && syncToGoogle,
    });

    setSaving(false);

    if (res.error) {
      setFeedback(res.error);
    } else if (res.syncedToGoogle) {
      setFeedback(
        `Saved ${name.trim()} and synced yearly recurring reminder to Google Calendar!`
      );
    } else {
      setFeedback(`Added ${name.trim()} to your Birthday Radar!`);
    }

    setName("");
    setDate("");
    setBirthYear("");
    setNotes("");
  };

  const handleDownloadIcs = (ev: (typeof events)[number]) => {
    const content = generateIcsEvent({
      uid: ev.id,
      title: `🎂 ${ev.name}'s ${ev.occasion === "anniversary" ? "Anniversary" : "Birthday"} (WishCat)`,
      date: ev.date,
      details:
        ev.notes ||
        `Send ${ev.name} a 3D Carrier Pigeon card on WishCat!`,
    });

    const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${ev.name.toLowerCase().replace(/\s+/g, "-")}-reminder.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-dots flex flex-col">
      <PlatformHeader themeColor={ACCENT} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Today's Urgent Birthday Banner */}
        {todayEvents.length > 0 && (
          <div className="rounded-[30px] bg-gradient-to-r from-[#EB6F82] via-[#EE7B63] to-[#9B86D4] text-white p-6 sm:p-8 shadow-lg">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/25 text-xs font-bold uppercase tracking-widest mb-2">
                  🎂 Today&apos;s Special Celebration
                </span>
                <h2 className="font-display text-2xl sm:text-4xl">
                  {todayEvents.map((e) => e.name).join(" & ")}{" "}
                  {todayEvents.length === 1 ? "is celebrating today!" : "are celebrating today!"}
                </h2>
                <p className="text-white/95 text-sm mt-1">
                  Send a wax-sealed Carrier Pigeon letter right now — pre-filled with love in seconds.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {todayEvents.map((ev) => (
                  <Link
                    key={ev.id}
                    href={`/?name=${encodeURIComponent(ev.name)}&occasion=${ev.occasion}${
                      ev.turningAge ? `&age=${ev.turningAge}` : ""
                    }&date=${encodeURIComponent(ev.date)}`}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white text-[#3b2624] font-bold text-sm shadow-md hover:scale-[1.02] transition-transform"
                  >
                    <Heart className="w-4 h-4 fill-current text-[#EB6F82]" />
                    <span>Wish {ev.name} Now</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Hero Row: Next Live Countdown + Google Calendar Control Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Live Countdown Spotlight */}
          <section className="lg:col-span-7 rounded-[30px] bg-white/95 border border-[#f1ddd6] p-6 sm:p-8 card-cuddle flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#EB6F82]">
                Counting Down With Love
              </span>
              {nextSpotlight ? (
                <>
                  <h1 className="font-display text-3xl sm:text-4xl text-[#3b2624] mt-1">
                    {nextSpotlight.isToday
                      ? `Today: ${nextSpotlight.name}'s Celebration!`
                      : `Looking forward to ${nextSpotlight.name}`}
                  </h1>
                  <p className="text-sm text-[#7c635e] mt-1">
                    {formatBirthdayLabel(nextSpotlight.date)}
                    {nextSpotlight.turningAge
                      ? ` • Turning ${nextSpotlight.turningAge}`
                      : ""}{" "}
                    •{" "}
                    <span className="capitalize">{nextSpotlight.occasion}</span>
                  </p>
                </>
              ) : (
                <>
                  <h1 className="font-display text-3xl sm:text-4xl text-[#3b2624] mt-1">
                    Loved Ones &amp; Special Days
                  </h1>
                  <p className="text-sm text-[#7c635e] mt-1">
                    Sync Google Calendar or save treasured dates below for cozy countdowns &amp; gentle morning reminders.
                  </p>
                </>
              )}
            </div>

            <div className="my-6">
              {nextSpotlight ? (
                <CountdownClock
                  targetDate={nextSpotlight.nextDate}
                  accentColor={ACCENT}
                  variant="hero"
                />
              ) : (
                <div className="rounded-3xl border border-dashed border-[#ebd4cb] bg-[#fffaf6] p-6 text-center space-y-3">
                  <WishCatMascot
                    mood="happy"
                    themeColor={ACCENT}
                    size="sm"
                    caption="Let's remember everyone!"
                  />
                  <p className="text-sm text-[#7c635e]">
                    Want to see live ticking countdowns &amp; Today&apos;s Celebration alerts right away?
                  </p>
                  <button
                    type="button"
                    onClick={toggleDemoMode}
                    className="px-5 py-2.5 rounded-full bg-[#EB6F82] text-white text-xs font-bold hover:opacity-95 cursor-pointer shadow-xs"
                  >
                    Preview Sample Celebrations (Includes Today!)
                  </button>
                </div>
              )}
            </div>

            {nextSpotlight && (
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#f5e7e1]">
                <span className="text-xs font-semibold text-[#7c635e]">
                  {nextSpotlight.isToday
                    ? "Happening right now!"
                    : `${nextSpotlight.daysUntil} day${nextSpotlight.daysUntil === 1 ? "" : "s"} to go`}
                </span>
                <Link
                  href={`/?name=${encodeURIComponent(nextSpotlight.name)}&occasion=${nextSpotlight.occasion}${
                    nextSpotlight.turningAge ? `&age=${nextSpotlight.turningAge}` : ""
                  }&date=${encodeURIComponent(nextSpotlight.date)}`}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#EB6F82] text-white text-xs font-bold hover:opacity-95 shadow-xs"
                >
                  <Heart className="w-3.5 h-3.5 fill-current" />
                  Write Card for {nextSpotlight.name}
                </Link>
              </div>
            )}
          </section>

          {/* Google Calendar Sync Panel */}
          <section className="lg:col-span-5 rounded-[30px] bg-white/95 border border-[#f1ddd6] p-6 sm:p-8 card-cuddle flex flex-col justify-between space-y-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#7c635e]">
                  <CalendarHeart className="w-4 h-4 text-[#67A0E0]" />
                  Google Calendar Sync
                </span>
                <button
                  type="button"
                  onClick={toggleDemoMode}
                  className={`px-3 py-1 rounded-full text-[11px] font-bold border cursor-pointer transition-colors ${
                    demoMode
                      ? "bg-[#EB6F82]/14 border-[#EB6F82]/40 text-[#EB6F82]"
                      : "bg-[#fffaf6] border-[#f1ddd6] text-[#7c635e]"
                  }`}
                >
                  {demoMode ? "Sample Active ✓" : "Try Sample Dates"}
                </button>
              </div>

              <h2 className="font-display text-2xl text-[#3b2624] mt-2">
                {googleStatus.connected
                  ? "Connected to Google Calendar"
                  : "Keep Every Birthday Close"}
              </h2>
              <p className="text-xs sm:text-sm text-[#7c635e] mt-1 leading-relaxed">
                {googleStatus.connected
                  ? `Signed in as ${googleStatus.email ?? "Google User"}. Upcoming birthdays are read automatically, and new dates save annual reminders back to Google.`
                  : "Read birthdays from Google Calendar and write annual recurring reminders (popup + 1-day email alerts) automatically."}
              </p>
            </div>

            {googleStatus.error && (
              <div className="rounded-2xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-700">
                {googleStatus.error}
              </div>
            )}

            <div className="space-y-3">
              {googleStatus.connected ? (
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => void refreshGoogleCalendar()}
                    disabled={googleStatus.loading}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-[#67A0E0] text-white text-sm font-bold hover:opacity-95 cursor-pointer"
                  >
                    <RefreshCw
                      className={`w-4 h-4 ${googleStatus.loading ? "animate-spin" : ""}`}
                    />
                    Refresh Events
                  </button>
                  <button
                    type="button"
                    onClick={() => void disconnectGoogle()}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-2xl border border-[#f1ddd6] text-[#7c635e] text-sm font-bold hover:bg-[#fffaf6] cursor-pointer"
                  >
                    <Unplug className="w-4 h-4" />
                    Disconnect
                  </button>
                </div>
              ) : googleStatus.configured ? (
                <a
                  href="/api/auth/google"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#EB6F82] text-white text-sm font-bold hover:opacity-95 transition-opacity shadow-sm"
                >
                  <CalendarHeart className="w-4 h-4" />
                  Connect Google Calendar
                </a>
              ) : (
                <div className="rounded-2xl bg-[#fffaf6] border border-[#f1ddd6] p-4 space-y-2 text-xs text-[#7c635e]">
                  <p className="font-bold text-[#3b2624]">
                    Google OAuth Setup Required for Live Account Sync
                  </p>
                  <p>
                    Add <code className="font-mono bg-white px-1 rounded">GOOGLE_CLIENT_ID</code> and{" "}
                    <code className="font-mono bg-white px-1 rounded">GOOGLE_CLIENT_SECRET</code> in{" "}
                    <code className="font-mono bg-white px-1 rounded">.env.local</code> with callback{" "}
                    <code className="font-mono bg-white px-1 rounded">/api/auth/google/callback</code>.
                  </p>
                  <p className="text-[11px] text-[#9e7d77]">
                    Local countdowns, 1-click Google Calendar quick-add links, and .ics exports work right now!
                  </p>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Bottom Workspace: Add Birthday Form + Upcoming Events Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Add Birthday Form */}
          <section className="lg:col-span-4 rounded-[30px] bg-white/95 border border-[#f1ddd6] p-6 card-cuddle space-y-4">
            <h2 className="font-display text-xl text-[#3b2624] flex items-center gap-2">
              <CalendarPlus className="w-5 h-5 text-[#EB6F82]" />
              Save a Special Date
            </h2>

            <form onSubmit={handleAddSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-[#3b2624] mb-1">
                  Person or Couple Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex Rivera"
                  className="w-full px-3.5 py-2.5 rounded-2xl border border-[#f1ddd6] bg-white text-sm text-[#3b2624]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-[#3b2624] mb-1">
                    Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-2xl border border-[#f1ddd6] bg-white text-sm text-[#3b2624]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#3b2624] mb-1">
                    Birth / Start Year
                  </label>
                  <input
                    type="number"
                    min={1900}
                    max={2100}
                    value={birthYear}
                    onChange={(e) => setBirthYear(e.target.value)}
                    placeholder="e.g. 2001"
                    className="w-full px-3 py-2.5 rounded-2xl border border-[#f1ddd6] bg-white text-sm text-[#3b2624]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3b2624] mb-1">
                  Occasion
                </label>
                <select
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value as Occasion)}
                  className="w-full px-3.5 py-2.5 rounded-2xl border border-[#f1ddd6] bg-white text-sm text-[#3b2624]"
                >
                  <option value="birthday">Birthday</option>
                  <option value="anniversary">Anniversary</option>
                  <option value="love">Love / Special Day</option>
                  <option value="general">Celebration</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3b2624] mb-1">
                  Sweet Reminder Note (optional)
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Adores strawberry cake & cozy cats"
                  className="w-full px-3.5 py-2.5 rounded-2xl border border-[#f1ddd6] bg-white text-sm text-[#3b2624]"
                />
              </div>

              {googleStatus.connected && (
                <label className="flex items-center gap-2 text-xs text-[#5a3b37] cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={syncToGoogle}
                    onChange={(e) => setSyncToGoogle(e.target.checked)}
                    className="rounded accent-[#EB6F82]"
                  />
                  <span>Also write yearly reminder to Google Calendar</span>
                </label>
              )}

              {feedback && (
                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-800 flex items-center gap-2">
                  <Check className="w-4 h-4 flex-shrink-0" />
                  <span>{feedback}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={saving}
                className="w-full py-3 rounded-2xl bg-[#EB6F82] text-white text-sm font-bold hover:opacity-95 transition-opacity inline-flex items-center justify-center gap-2 cursor-pointer shadow-xs"
              >
                <Plus className="w-4 h-4" />
                <span>{saving ? "Saving..." : "Save Special Day"}</span>
              </button>
            </form>
          </section>

          {/* Upcoming Timeline List */}
          <section className="lg:col-span-8 rounded-[30px] bg-white/95 border border-[#f1ddd6] p-6 card-cuddle space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl text-[#3b2624]">
                  Upcoming Celebrations ({filteredEvents.length})
                </h2>
                <p className="text-xs text-[#7c635e]">
                  Sorted lovingly by nearest special day
                </p>
              </div>

              <div className="flex items-center gap-1 bg-[#fffaf6] border border-[#f1ddd6] rounded-full p-1">
                {(["all", "today", "week", "month"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className={`px-3 py-1 rounded-full text-xs font-bold capitalize cursor-pointer transition-colors ${
                      filter === tab
                        ? "bg-[#EB6F82] text-white shadow-2xs"
                        : "text-[#7c635e] hover:text-[#3b2624]"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {filteredEvents.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-[#ebd4cb] bg-[#fffaf6] p-10 text-center space-y-3">
                <p className="text-sm text-[#7c635e]">
                  No special days match this filter yet.
                </p>
                {!demoMode && (
                  <button
                    type="button"
                    onClick={toggleDemoMode}
                    className="px-4 py-2 rounded-full bg-[#EB6F82] text-white text-xs font-bold cursor-pointer"
                  >
                    Preview Sample Celebrations
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredEvents.map((ev) => {
                  const quickAddUrl = buildGoogleCalendarQuickAddUrl({
                    title: `🎂 ${ev.name}'s ${ev.occasion === "anniversary" ? "Anniversary" : "Birthday"} (WishCat)`,
                    date: ev.date,
                    details: ev.notes,
                  });

                  return (
                    <div
                      key={ev.id}
                      className={`rounded-3xl border p-4 space-y-3 transition-all ${
                        ev.isToday
                          ? "bg-[#EB6F82]/8 border-[#EB6F82]/40 shadow-xs"
                          : "bg-[#fffaf6] border-[#f1ddd6] hover:bg-white"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-base text-[#3b2624]">
                              {ev.name}
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                ev.source === "google"
                                  ? "bg-sky-100 text-sky-800"
                                  : ev.source === "demo"
                                    ? "bg-amber-100 text-amber-800"
                                    : "bg-rose-100 text-rose-800"
                              }`}
                            >
                              {ev.source === "google"
                                ? "Google Cal"
                                : ev.source === "demo"
                                  ? "Sample"
                                  : "Saved"}
                            </span>
                          </div>
                          <p className="text-xs text-[#7c635e] mt-0.5">
                            {formatBirthdayLabel(ev.date)}
                            {ev.turningAge ? ` • Turning ${ev.turningAge}` : ""} •{" "}
                            <span className="capitalize">{ev.occasion}</span>
                          </p>
                        </div>

                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                            ev.isToday
                              ? "bg-[#EB6F82] text-white"
                              : ev.isTomorrow
                                ? "bg-amber-500 text-white"
                                : "bg-white border border-[#f1ddd6] text-[#3b2624]"
                          }`}
                        >
                          {ev.isToday
                            ? "TODAY!"
                            : ev.isTomorrow
                              ? "Tomorrow"
                              : `${ev.daysUntil}d left`}
                        </span>
                      </div>

                      {ev.notes && (
                        <p className="text-xs text-[#7c635e] line-clamp-2">
                          {ev.notes}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#f1ddd6]">
                        <Link
                          href={`/?name=${encodeURIComponent(ev.name)}&occasion=${ev.occasion}${
                            ev.turningAge ? `&age=${ev.turningAge}` : ""
                          }&date=${encodeURIComponent(ev.date)}`}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#EB6F82] text-white text-xs font-bold hover:opacity-95"
                        >
                          <Heart className="w-3.5 h-3.5 fill-current" />
                          Send Love Card
                        </Link>

                        <div className="flex items-center gap-1.5">
                          <a
                            href={quickAddUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Add to Google Calendar"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white border border-[#f1ddd6] text-[11px] font-bold text-[#3b2624] hover:bg-[#fff2ed]"
                          >
                            <ExternalLink className="w-3 h-3" />
                            GCal
                          </a>
                          <button
                            type="button"
                            onClick={() => handleDownloadIcs(ev)}
                            title="Download .ics calendar reminder"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white border border-[#f1ddd6] text-[11px] font-bold text-[#3b2624] hover:bg-[#fff2ed] cursor-pointer"
                          >
                            <Download className="w-3 h-3" />
                            .ics
                          </button>
                          {ev.source !== "demo" && (
                            <button
                              type="button"
                              onClick={() =>
                                void removeBirthday(ev.id, ev.googleEventId)
                              }
                              aria-label={`Remove ${ev.name}`}
                              className="w-7 h-7 rounded-full bg-white border border-[#f1ddd6] flex items-center justify-center text-[#9e7d77] hover:text-rose-600 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
