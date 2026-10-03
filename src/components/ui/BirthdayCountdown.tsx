"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { Gift, PartyPopper, Cake, Clock, Sparkles } from "lucide-react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isToday: boolean;
  isMidnight: boolean;
}

const MONTH_NAMES = [
  "", "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const MONTH_FULL = [
  "", "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function ordinal(n: number): string {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

/**
 * Counts down to 12:00 AM midnight (00:00:00) of the birthday.
 */
function getTimeUntilBirthdayMidnight(month: number, day: number): TimeLeft {
  const now = new Date();
  const yr = now.getFullYear();

  const isToday = now.getMonth() === month - 1 && now.getDate() === day;

  if (isToday) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isToday: true, isMidnight: false };
  }

  // Target = midnight (00:00:00) of the birthday
  let target = new Date(yr, month - 1, day, 0, 0, 0, 0);
  if (target.getTime() <= now.getTime()) {
    target = new Date(yr + 1, month - 1, day, 0, 0, 0, 0);
  }

  const diff = target.getTime() - now.getTime();
  const totalSeconds = Math.max(0, Math.floor(diff / 1000));
  const isMidnight = totalSeconds === 0;

  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    isToday: false,
    isMidnight,
  };
}

function UnitBox({ value, label }: { value: number; label: string }) {
  const prevRef = useRef(value);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (prevRef.current !== value) {
      setAnimate(true);
      const t = setTimeout(() => setAnimate(false), 300);
      prevRef.current = value;
      return () => clearTimeout(t);
    }
  }, [value]);

  const display = String(value).padStart(2, "0");

  return (
    <div className="flex flex-col items-center gap-1.5 sm:gap-2">
      <div
        className={`
          relative w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24
          rounded-2xl sm:rounded-3xl
          flex items-center justify-center
          font-serif text-2xl sm:text-3xl md:text-4xl font-bold
          select-none overflow-hidden
          bg-gradient-to-b from-[#2a133d] to-[#150924]
          border-2 border-pink-400/40
          shadow-xl shadow-rose-950/40 text-pink-100
          transition-all duration-300
          ${animate ? "scale-105 border-pink-300 shadow-[0_0_20px_rgba(244,63,94,0.4)]" : "scale-100"}
        `}
        aria-label={`${value} ${label}`}
      >
        {/* Subtle glass reflection */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-transparent pointer-events-none" />
        {/* Card split line */}
        <div className="absolute inset-x-0 top-1/2 h-px bg-pink-500/25" />
        <span className="relative z-10 tabular-nums tracking-wide">{display}</span>
      </div>
      <span className="text-[10px] sm:text-xs font-bold tracking-widest uppercase text-pink-300/90">
        {label}
      </span>
    </div>
  );
}

export function BirthdayCountdown() {
  // Default to 7 days from now so the countdown is IMMEDIATELY VISIBLE and ticking!
  const getUpcomingDate = () => {
    const d = new Date();
    d.setDate(d.getDate() + 7);
    return { month: String(d.getMonth() + 1), day: String(d.getDate()) };
  };

  const [month, setMonth] = useState<string>("10");
  const [day, setDay] = useState<string>("25");
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeUntilBirthdayMidnight(10, 25));
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize from localStorage or default upcoming date
  useEffect(() => {
    let initialM: string;
    let initialD: string;

    try {
      const savedMonth = localStorage.getItem("wishcat_bd_month");
      const savedDay = localStorage.getItem("wishcat_bd_day");
      if (savedMonth && savedDay) {
        initialM = savedMonth;
        initialD = savedDay;
      } else {
        const upcoming = getUpcomingDate();
        initialM = upcoming.month;
        initialD = upcoming.day;
      }
    } catch {
      const upcoming = getUpcomingDate();
      initialM = upcoming.month;
      initialD = upcoming.day;
    }

    setMonth(initialM);
    setDay(initialD);
    setTimeLeft(getTimeUntilBirthdayMidnight(Number(initialM), Number(initialD)));
    setIsInitialized(true);
  }, []);

  // Update countdown every second
  useEffect(() => {
    if (!month || !day) return;

    const m = Number(month);
    const d = Number(day);
    if (isNaN(m) || isNaN(d) || m < 1 || m > 12 || d < 1 || d > 31) return;

    const tick = () => {
      setTimeLeft(getTimeUntilBirthdayMidnight(m, d));
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [month, day]);

  const updateBirthday = useCallback((newMonth: string, newDay: string) => {
    setMonth(newMonth);
    setDay(newDay);
    try {
      localStorage.setItem("wishcat_bd_month", newMonth);
      localStorage.setItem("wishcat_bd_day", newDay);
    } catch {
      // ignore storage error
    }
  }, []);

  const handleMonthChange = (newMonth: string) => {
    const m = Number(newMonth);
    const maxDays = new Date(new Date().getFullYear(), m, 0).getDate();
    let currentDay = Number(day) || 1;
    if (currentDay > maxDays) currentDay = maxDays;
    updateBirthday(newMonth, String(currentDay));
  };

  const handleDayChange = (newDay: string) => {
    const d = Number(newDay);
    const m = Number(month) || 1;
    const maxDays = new Date(new Date().getFullYear(), m, 0).getDate();
    if (d > maxDays) {
      updateBirthday(month, String(maxDays));
    } else {
      updateBirthday(month, newDay);
    }
  };

  // Quick Preset Handlers
  const setPreset = (offsetDays: number) => {
    const target = new Date();
    target.setDate(target.getDate() + offsetDays);
    updateBirthday(String(target.getMonth() + 1), String(target.getDate()));
  };

  const mNum = Number(month) || 1;
  const dNum = Number(day) || 1;
  const maxDaysInSelectedMonth = new Date(new Date().getFullYear(), mNum, 0).getDate();
  const isCelebrating = timeLeft?.isToday || timeLeft?.isMidnight;

  return (
    <section className="w-full max-w-4xl mx-auto my-14 px-4" aria-label="Birthday countdown timer">
      <div className="relative rounded-3xl overflow-hidden border-2 border-pink-500/30 shadow-[0_0_50px_rgba(244,63,94,0.18)] bg-gradient-to-b from-[#1d1033] via-[#130b22] to-[#0a0515] p-6 sm:p-10">
        {/* Ambient Warm Rose Glows */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 rounded-full bg-rose-500/15 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -right-16 w-56 h-56 rounded-full bg-amber-500/15 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center text-center">
          {/* Elegant Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-500/15 border border-pink-400/35 mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-pink-300 animate-pulse" />
            <span className="text-xs font-bold tracking-wider uppercase text-pink-200">
              Midnight Birthday Countdown
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-white tracking-tight mb-2">
            When is the <span className="loving-gradient-text">Special Day?</span>
          </h2>
          <p className="text-xs sm:text-sm text-pink-100/80 mb-8 max-w-md leading-relaxed">
            Select a birthday to watch the anticipation build down to the very second — unlocking at{" "}
            <span className="text-amber-300 font-bold">12:00 AM midnight</span> sharp.
          </p>

          {/* Interactive Date Picker & Quick Presets */}
          <div className="w-full max-w-md flex flex-col items-center gap-3.5 mb-8 bg-[#1f1235]/90 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-pink-500/25 shadow-xl">
            <div className="w-full flex items-center justify-between gap-3">
              {/* Month */}
              <div className="flex-1 flex flex-col gap-1.5 text-left">
                <label htmlFor="bd-month" className="text-[11px] font-bold text-pink-300/90 uppercase tracking-wider">
                  Month
                </label>
                <select
                  id="bd-month"
                  value={month}
                  onChange={(e) => handleMonthChange(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#110722] border border-pink-500/35 focus:border-pink-300 focus:outline-none text-sm font-semibold text-white cursor-pointer shadow-inner transition-all"
                >
                  {MONTH_NAMES.slice(1).map((m, i) => (
                    <option key={m} value={String(i + 1)}>
                      {m} ({MONTH_FULL[i + 1]})
                    </option>
                  ))}
                </select>
              </div>

              {/* Day */}
              <div className="w-24 sm:w-28 flex flex-col gap-1.5 text-left">
                <label htmlFor="bd-day" className="text-[11px] font-bold text-pink-300/90 uppercase tracking-wider">
                  Day
                </label>
                <input
                  id="bd-day"
                  type="number"
                  min={1}
                  max={maxDaysInSelectedMonth}
                  value={day}
                  onChange={(e) => handleDayChange(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#110722] border border-pink-500/35 focus:border-pink-300 focus:outline-none text-sm font-semibold text-white text-center shadow-inner transition-all"
                />
              </div>
            </div>

            {/* Quick Presets */}
            <div className="w-full flex items-center justify-center gap-1.5 flex-wrap pt-1 text-xs">
              <span className="text-[11px] text-pink-300/70 mr-1 font-medium">Quick:</span>
              <button
                type="button"
                onClick={() => setPreset(0)}
                className="px-2.5 py-1 rounded-lg bg-[#140a26] hover:bg-pink-900/40 text-pink-200 border border-pink-500/25 hover:border-pink-400 font-semibold transition-colors"
              >
                Today
              </button>
              <button
                type="button"
                onClick={() => setPreset(1)}
                className="px-2.5 py-1 rounded-lg bg-[#140a26] hover:bg-pink-900/40 text-pink-200 border border-pink-500/25 hover:border-pink-400 font-semibold transition-colors"
              >
                Tomorrow
              </button>
              <button
                type="button"
                onClick={() => setPreset(7)}
                className="px-2.5 py-1 rounded-lg bg-[#140a26] hover:bg-pink-900/40 text-pink-200 border border-pink-500/25 hover:border-pink-400 font-semibold transition-colors"
              >
                +1 Week
              </button>
              <button
                type="button"
                onClick={() => setPreset(30)}
                className="px-2.5 py-1 rounded-lg bg-[#140a26] hover:bg-pink-900/40 text-pink-200 border border-pink-500/25 hover:border-pink-400 font-semibold transition-colors"
              >
                +1 Month
              </button>
            </div>
          </div>

          {/* ── LIVE COUNTDOWN OR CELEBRATION ── */}
          {isCelebrating ? (
            /* Celebration Screen */
            <div className="flex flex-col items-center gap-4 py-4 animate-[fadeIn_0.3s_ease-out]">
              <div className="text-5xl sm:text-6xl animate-bounce">🎂🎉💖</div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-pink-200">
                {timeLeft?.isMidnight ? "The Clock Struck 12:00 AM! 🕛" : "Today is the Big Day! 🎂"}
              </h3>
              <p className="text-sm text-pink-100 max-w-sm">
                The magical moment is here for {MONTH_FULL[mNum]} {ordinal(dNum)}. Send your personalized birthday wish now!
              </p>
              <a
                href="/create/birthday"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 text-white font-bold text-sm shadow-xl shadow-rose-500/40 hover:scale-105 active:scale-95 transition-all mt-2"
              >
                <PartyPopper className="w-4 h-4 text-white" />
                <span>Create & Send Card Now</span>
              </a>
            </div>
          ) : (
            /* Active Live Countdown Clock */
            <div className="w-full flex flex-col items-center gap-6">
              {/* Target Pill */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-500/15 border border-pink-400/35">
                <Clock className="w-3.5 h-3.5 text-pink-300" />
                <span className="text-xs sm:text-sm font-semibold text-pink-200">
                  Target: 12:00 AM Midnight · {MONTH_NAMES[mNum]} {ordinal(dNum)}
                </span>
              </div>

              {/* 4 Digit Boxes */}
              <div className="flex items-center gap-2.5 sm:gap-4 md:gap-5">
                <UnitBox value={timeLeft?.days ?? 0} label="Days" />
                <span className="text-2xl sm:text-3xl font-serif text-pink-400/50 mb-6 animate-pulse">:</span>
                <UnitBox value={timeLeft?.hours ?? 0} label="Hours" />
                <span className="text-2xl sm:text-3xl font-serif text-pink-400/50 mb-6 animate-pulse">:</span>
                <UnitBox value={timeLeft?.minutes ?? 0} label="Mins" />
                <span className="text-2xl sm:text-3xl font-serif text-pink-400/50 mb-6 animate-pulse">:</span>
                <UnitBox value={timeLeft?.seconds ?? 0} label="Secs" />
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-md mt-2">
                <a
                  href="/create/birthday"
                  className="w-full flex items-center justify-center gap-2.5 py-4 px-6 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 text-white font-bold text-sm shadow-xl shadow-rose-500/35 hover:scale-[1.02] active:scale-98 transition-all"
                >
                  <Gift className="w-4 h-4 text-white" />
                  <span>Personalize Card for {MONTH_NAMES[mNum]} {ordinal(dNum)}</span>
                </a>
              </div>

              {/* Nudge pills */}
              {timeLeft && timeLeft.days <= 7 && timeLeft.days > 0 && (
                <div className="px-4 py-2 rounded-full bg-pink-500/15 border border-pink-400/35 text-pink-200 text-xs font-semibold flex items-center gap-2 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 text-pink-300" />
                  <span>Less than a week away — surprise them at midnight!</span>
                </div>
              )}
              {timeLeft && timeLeft.days === 0 && (
                <div className="px-4 py-2 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-200 text-xs font-bold animate-pulse shadow-md">
                  ⚡ Final hours countdown to midnight tonight!
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
