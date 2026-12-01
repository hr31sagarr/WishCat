"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarHeart, Eye, Feather, Heart, RotateCcw } from "lucide-react";
import { useBirthdays } from "@/context/BirthdayContext";
import { CAT_IMAGES } from "@/lib/catImages";
import BirthdayNotifier from "@/components/notifications/BirthdayNotifier";

interface PlatformHeaderProps {
  themeColor?: string;
  onResetStudio?: () => void;
  showReset?: boolean;
  rightExtra?: React.ReactNode;
}

export default function PlatformHeader({
  themeColor = "#EB6F82",
  onResetStudio,
  showReset = false,
  rightExtra,
}: PlatformHeaderProps) {
  const pathname = usePathname();
  const { googleStatus, todayEvents } = useBirthdays();

  const navItems = [
    { href: "/", label: "Wish Studio", icon: Feather },
    {
      href: "/countdowns",
      label: "Special Days",
      icon: CalendarHeart,
      badge: todayEvents.length > 0 ? todayEvents.length : undefined,
    },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#f1ddd6]/90 bg-[#fff9f5]/88 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-3">
        {/* Brand Identity */}
        <Link href="/" className="flex items-center gap-3 min-w-0 group">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={CAT_IMAGES.mascot}
            alt="WishCat mascot"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl object-cover ring-2 ring-white shadow-sm flex-shrink-0 group-hover:scale-105 group-hover:-rotate-3 transition-transform"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-display text-xl sm:text-2xl text-[#3b2624] leading-none">
                WishCat
              </span>
              <span
                className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide"
                style={{
                  backgroundColor: `${themeColor}1c`,
                  color: themeColor,
                }}
              >
                <Heart className="w-2.5 h-2.5 fill-current" />
                Made with Love
              </span>
            </div>
            <p className="text-[11px] text-[#7c635e] hidden md:block">
              Sweet 3D Pigeon Letters • Live Countdowns • Keepsakes
            </p>
          </div>
        </Link>

        {/* Primary Platform Tabs */}
        <nav
          aria-label="Platform navigation"
          className="flex items-center gap-1 bg-white/90 border border-[#f1ddd6] rounded-full p-1 shadow-2xs"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                  active
                    ? "text-white shadow-xs"
                    : "text-[#7c635e] hover:text-[#3b2624] hover:bg-[#fff2ed]"
                }`}
                style={active ? { backgroundColor: themeColor } : {}}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
                {item.badge !== undefined && (
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                      active
                        ? "bg-white/25 text-white"
                        : "bg-[#EB6F82]/15 text-[#EB6F82]"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {rightExtra}

          {googleStatus.connected && (
            <Link
              href="/countdowns"
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Calendar Synced
            </Link>
          )}

          <Link
            href="/c/demo"
            target="_blank"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#f1ddd6] text-xs font-bold text-[#3b2624] hover:bg-[#fff2ed] transition-colors shadow-2xs"
          >
            <Eye className="w-3.5 h-3.5" style={{ color: themeColor }} />
            <span>Preview Magic</span>
          </Link>

          {showReset && onResetStudio && (
            <button
              type="button"
              onClick={onResetStudio}
              title="Start a fresh letter"
              className="hidden md:inline-flex items-center gap-1 px-2.5 py-2 rounded-full text-xs font-medium text-[#7c635e] hover:text-[#3b2624] hover:bg-white/80 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}

          <BirthdayNotifier themeColor={themeColor} />
        </div>
      </div>
    </header>
  );
}
