"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bell,
  BellRing,
  Calendar,
  Feather,
  Sparkles,
  X,
} from "lucide-react";
import { useBirthdays } from "@/context/BirthdayContext";
import { formatBirthdayLabel } from "@/lib/countdown";

const NOTIFIED_TODAY_KEY = "wishcat_notified_date_v1";

function getBrowserNotifPermission(): NotificationPermission | "unsupported" {
  if (typeof window === "undefined" || !("Notification" in window)) {
    return "unsupported";
  }
  return Notification.permission;
}

export default function BirthdayNotifier({
  themeColor = "#EB6F82",
}: {
  themeColor?: string;
}) {
  const {
    todayEvents,
    upcomingSoonEvents,
    demoMode,
    toggleDemoMode,
  } = useBirthdays();

  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [permOverride, setPermOverride] = useState<
    NotificationPermission | "unsupported" | null
  >(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const detectedPerm = useSyncExternalStore(
    () => () => {},
    getBrowserNotifPermission,
    () => "unsupported" as const
  );
  const permission = permOverride ?? detectedPerm;

  const badgeCount = todayEvents.length + upcomingSoonEvents.length;

  // Dispatch native browser notification once per day when someone has a birthday today
  useEffect(() => {
    if (
      permission !== "granted" ||
      todayEvents.length === 0 ||
      typeof window === "undefined"
    ) {
      return;
    }

    const todayKey = new Date().toISOString().slice(0, 10);
    try {
      const last = localStorage.getItem(NOTIFIED_TODAY_KEY);
      if (last === todayKey) return;

      const names = todayEvents.map((e) => e.name).join(", ");
      const notif = new Notification("🎂 WishCat Birthday Alert!", {
        body: `Today is ${names}'s celebration! Send them a 3D Carrier Pigeon card.`,
      });
      notif.onclick = () => {
        window.focus();
        router.push("/countdowns");
      };
      localStorage.setItem(NOTIFIED_TODAY_KEY, todayKey);
    } catch {
      // Ignore Notification constructor errors in restricted browsers
    }
  }, [permission, todayEvents, router]);

  // Close popover on outside click
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("mousedown", onPointerDown);
    return () => window.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  const requestBrowserAlerts = async () => {
    if (typeof window === "undefined" || !("Notification" in window)) return;
    try {
      const result = await Notification.requestPermission();
      setPermOverride(result);
    } catch {}
  };

  return (
    <div ref={panelRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Special day reminders"
        className="relative w-10 h-10 rounded-full bg-white border border-[#f1ddd6] flex items-center justify-center text-[#3b2624] hover:bg-[#fff2ed] transition-colors shadow-2xs cursor-pointer"
      >
        {todayEvents.length > 0 ? (
          <BellRing className="w-4 h-4" style={{ color: themeColor }} />
        ) : (
          <Bell className="w-4 h-4 text-[#7c635e]" />
        )}

        {badgeCount > 0 && (
          <span
            className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold text-white flex items-center justify-center shadow-xs"
            style={{ backgroundColor: themeColor }}
          >
            {badgeCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2.5 w-[330px] sm:w-[380px] rounded-3xl bg-white border border-[#f1ddd6] shadow-2xl overflow-hidden z-50 step-enter">
          <div className="px-5 py-4 bg-[#fffaf6] border-b border-[#f1ddd6] flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg text-[#3b2624]">
                Special Day Reminders
              </h3>
              <p className="text-xs text-[#7c635e]">
                Never miss celebrating someone you love
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="w-8 h-8 rounded-full hover:bg-white flex items-center justify-center text-[#7c635e] cursor-pointer"
              aria-label="Close notifications"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="max-h-[380px] overflow-y-auto p-4 space-y-4">
            {/* Browser Push Permission Prompt */}
            {permission === "default" && (
              <div className="rounded-2xl bg-[#fffaf6] border border-[#f1ddd6] p-3 flex items-center justify-between gap-2">
                <p className="text-xs text-[#5a3b37]">
                  Get gentle morning reminders on special days
                </p>
                <button
                  type="button"
                  onClick={requestBrowserAlerts}
                  className="px-3 py-1.5 rounded-full text-xs font-bold text-white flex-shrink-0 cursor-pointer"
                  style={{ backgroundColor: themeColor }}
                >
                  Enable
                </button>
              </div>
            )}

            {/* Today's Celebrations */}
            {todayEvents.length > 0 && (
              <div className="space-y-2">
                <span
                  className="text-[10px] font-bold uppercase tracking-widest block"
                  style={{ color: themeColor }}
                >
                  🎂 Celebrating Today
                </span>
                {todayEvents.map((ev) => (
                  <div
                    key={ev.id}
                    className="rounded-2xl border p-3.5 space-y-2.5"
                    style={{
                      backgroundColor: `${themeColor}0E`,
                      borderColor: `${themeColor}38`,
                    }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-[#3b2624]">
                          Today is {ev.name}&apos;s{" "}
                          {ev.occasion === "anniversary"
                            ? "Anniversary"
                            : "Birthday"}
                          !
                        </p>
                        <p className="text-xs text-[#7c635e]">
                          {ev.turningAge
                            ? `Turning ${ev.turningAge} today`
                            : "Send them a warm carrier pigeon hug"}
                        </p>
                      </div>
                    </div>
                    <Link
                      href={`/?name=${encodeURIComponent(ev.name)}&occasion=${ev.occasion}${
                        ev.turningAge ? `&age=${ev.turningAge}` : ""
                      }&date=${encodeURIComponent(ev.date)}`}
                      onClick={() => setOpen(false)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold text-white hover:opacity-95"
                      style={{ backgroundColor: themeColor }}
                    >
                      <Feather className="w-3.5 h-3.5" />
                      Send Loving Card
                    </Link>
                  </div>
                ))}
              </div>
            )}

            {/* Upcoming 7 Days */}
            {upcomingSoonEvents.length > 0 && (
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#9e7d77] block">
                  Coming Up This Week
                </span>
                {upcomingSoonEvents.map((ev) => (
                  <div
                    key={ev.id}
                    className="rounded-2xl border border-[#f1ddd6] p-3 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#3b2624] truncate">
                        {ev.name}
                      </p>
                      <p className="text-xs text-[#7c635e]">
                        {formatBirthdayLabel(ev.date)} •{" "}
                        {ev.isTomorrow ? "Tomorrow" : `In ${ev.daysUntil} days`}
                      </p>
                    </div>
                    <Link
                      href={`/?name=${encodeURIComponent(ev.name)}&occasion=${ev.occasion}${
                        ev.turningAge ? `&age=${ev.turningAge}` : ""
                      }&date=${encodeURIComponent(ev.date)}`}
                      onClick={() => setOpen(false)}
                      className="px-3 py-1.5 rounded-full text-xs font-bold bg-[#fff7f3] border border-[#f1ddd6] text-[#3b2624] hover:bg-[#ffede5] flex-shrink-0"
                    >
                      Prepare Card
                    </Link>
                  </div>
                ))}
              </div>
            )}

            {badgeCount === 0 && (
              <div className="text-center py-4 space-y-3">
                <Sparkles className="w-7 h-7 mx-auto text-[#dfb8aa]" />
                <p className="text-xs text-[#7c635e]">
                  No birthdays today or this week yet. Connect Google Calendar or
                  preview sample dates to see cozy reminders!
                </p>
                {!demoMode && (
                  <button
                    type="button"
                    onClick={toggleDemoMode}
                    className="px-4 py-1.5 rounded-full text-xs font-bold text-white cursor-pointer"
                    style={{ backgroundColor: themeColor }}
                  >
                    Preview Sample Celebrations
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="px-5 py-3 bg-[#fffaf6] border-t border-[#f1ddd6] flex items-center justify-between">
            <Link
              href="/countdowns"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-1.5 text-xs font-bold hover:underline"
              style={{ color: themeColor }}
            >
              <Calendar className="w-3.5 h-3.5" />
              Open Special Days &amp; Calendar →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
