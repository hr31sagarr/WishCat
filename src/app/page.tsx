import React from "react";
import Link from "next/link";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { BirthdayCountdown } from "@/components/ui/BirthdayCountdown";
import { HeroInteractiveCardPreview } from "@/components/home/HeroInteractiveCardPreview";
import { CatSpotlightShowcase } from "@/components/home/CatSpotlightShowcase";
import { ExperienceWalkthrough } from "@/components/home/ExperienceWalkthrough";
import { TestimonialsWall } from "@/components/home/TestimonialsWall";
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Heart,
  Gift,
  Music,
  Cake,
  Play,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-[var(--bg)] text-[var(--text-primary)] selection:bg-rose-500/20">

      {/* ── AMBIENT BACKGROUND ORBS ── */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none -z-10 overflow-hidden"
      >
        {/* Top center warm rose bloom */}
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full bg-rose-500/10 dark:bg-rose-500/20 blur-[120px]" />
        {/* Right purple aurora */}
        <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] rounded-full bg-purple-600/8 dark:bg-purple-600/15 blur-[150px]" />
        {/* Bottom left amber warmth */}
        <div className="absolute bottom-0 -left-40 w-[550px] h-[400px] rounded-full bg-amber-500/8 dark:bg-amber-500/12 blur-[140px]" />
        {/* Subtle dot grid */}
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #f43f5e 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />
      </div>

      {/* ── NAVBAR ── */}
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-2 sticky top-0 z-50">
        <header className="glass rounded-2xl px-5 py-3 sm:px-7 sm:py-3.5 flex items-center justify-between shadow-[0_2px_16px_rgba(0,0,0,0.06)] dark:shadow-[0_2px_20px_rgba(0,0,0,0.3)] border border-[var(--border)]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 select-none group shrink-0">
            <span className="text-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 inline-block">
              🐱
            </span>
            <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-[var(--text-primary)]">
              Wish<span className="loving-gradient-text">Cat</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-[var(--text-muted)]">
            <a href="#preview" className="hover:text-[var(--accent)] transition-colors">
              Card Preview
            </a>
            <a href="#countdown" className="hover:text-[var(--accent)] transition-colors">
              Midnight Clock
            </a>
            <a href="#messengers" className="hover:text-[var(--accent)] transition-colors">
              Delivery Cats
            </a>
            <a href="#journey" className="hover:text-[var(--accent)] transition-colors">
              How It Works
            </a>
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2.5">
            <Link
              href="/c/demo"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors px-3.5 py-2 rounded-xl border border-[var(--border)] hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
            >
              <Play className="w-3 h-3 fill-current" />
              <span>Live Demo</span>
            </Link>
            <ThemeToggle />
          </div>
        </header>
      </div>

      {/* ── MAIN ── */}
      <main className="flex-1 w-full">

        {/* ── HERO SECTION ── */}
        <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24 pb-8 sm:pb-16 text-center">

          {/* Eyebrow label */}
          <div className="inline-flex items-center gap-2 shimmer-badge pill pill-accent mb-6 shadow-sm">
            <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
            <span>The Midnight Birthday Experience</span>
          </div>

          {/* H1 */}
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.06] max-w-5xl mx-auto mb-6 text-[var(--text-primary)]">
            An Unforgettable Birthday Reveal,{" "}
            <span className="loving-gradient-text italic">
              Unlocked at Midnight.
            </span>
          </h1>

          {/* Sub-headline */}
          <p className="text-base sm:text-lg md:text-xl text-[var(--text-secondary)] font-light max-w-2xl mx-auto mb-10 leading-relaxed">
            Send a private, heartwarming digital celebration guarded by whimsical
            cats — complete with wax seal reveals, candle blowing, personal
            letters, and cherished memories.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-10">
            <Link
              href="/create/birthday"
              className="btn-primary w-full sm:w-auto text-sm sm:text-base"
            >
              <Cake className="w-5 h-5 shrink-0" />
              <span>Design a Birthday Wish</span>
              <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/create/anniversary"
              className="btn-secondary w-full sm:w-auto text-sm sm:text-base border-[var(--border)]"
            >
              <Heart className="w-4 h-4 text-rose-500 fill-rose-500 shrink-0" />
              <span>Anniversary Card</span>
            </Link>
          </div>

          {/* Trust bar */}
          <div className="flex items-center justify-center gap-3 text-xs text-[var(--text-muted)] font-medium">
            <div className="flex -space-x-1.5">
              {["💖", "🎂", "🐱", "✨"].map((emoji, i) => (
                <div
                  key={i}
                  className="w-7 h-7 rounded-full bg-[var(--surface)] border border-[var(--border)] text-sm flex items-center justify-center shadow-sm"
                >
                  {emoji}
                </div>
              ))}
            </div>
            <span>10,000+ midnight surprises delivered</span>
            <span className="w-1 h-1 rounded-full bg-[var(--border)] inline-block" />
            <span className="text-[var(--success)] font-semibold">100% Free</span>
          </div>
        </section>

        {/* ── HERO CARD PREVIEW ── */}
        <section id="preview" className="w-full max-w-4xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24">
          <HeroInteractiveCardPreview />
        </section>

        {/* ── DIVIDER ── */}
        <div className="section-divider mb-16 sm:mb-24" />

        {/* ── MIDNIGHT COUNTDOWN ── */}
        <section id="countdown" className="w-full max-w-6xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24">
          <BirthdayCountdown />
        </section>

        {/* ── HOW IT WORKS ── */}
        <section id="journey" className="w-full max-w-6xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24">
          <ExperienceWalkthrough />
        </section>

        {/* ── FELINE MESSENGERS ── */}
        <section
          id="messengers"
          className="w-full max-w-6xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24"
        >
          <CatSpotlightShowcase />
        </section>

        {/* ── TESTIMONIALS ── */}
        <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24">
          <TestimonialsWall />
        </section>

        {/* ── ZERO-FRICTION PROMISES ── */}
        <section className="w-full max-w-5xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                icon: ShieldCheck,
                color: "text-emerald-500 dark:text-emerald-400",
                bg: "bg-emerald-50 dark:bg-emerald-500/10",
                border: "border-emerald-200 dark:border-emerald-500/25",
                title: "Zero Signup or Password",
                sub: "Ready in under 60 seconds",
              },
              {
                icon: Music,
                color: "text-violet-500 dark:text-violet-400",
                bg: "bg-violet-50 dark:bg-violet-500/10",
                border: "border-violet-200 dark:border-violet-500/25",
                title: "Interactive Audio Magic",
                sub: "Chimes, meows & ambient melodies",
              },
              {
                icon: Gift,
                color: "text-rose-500 dark:text-rose-400",
                bg: "bg-rose-50 dark:bg-rose-500/10",
                border: "border-rose-200 dark:border-rose-500/25",
                title: "100% Free Forever",
                sub: "Zero ads, zero subscriptions",
              },
            ].map((item) => (
              <div
                key={item.title}
                className={`flex items-start gap-4 p-5 rounded-2xl border ${item.border} bg-[var(--surface)] shadow-sm`}
              >
                <div
                  className={`w-11 h-11 rounded-xl ${item.bg} border ${item.border} flex items-center justify-center shrink-0`}
                >
                  <item.icon className={`w-5 h-5 ${item.color}`} />
                </div>
                <div>
                  <p className="text-sm font-bold text-[var(--text-primary)]">{item.title}</p>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── FINAL CTA ── */}
        <section className="w-full max-w-5xl mx-auto px-4 sm:px-6 pb-24 sm:pb-32">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#1a0d2e] via-[#0f0720] to-[#07030f] p-10 sm:p-16 text-center noise-overlay">
            {/* Decorative blurs */}
            <div className="absolute -top-20 right-0 w-72 h-72 rounded-full bg-rose-500/20 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 left-0 w-64 h-64 rounded-full bg-amber-500/15 blur-3xl pointer-events-none" />
            <div className="absolute inset-0 border border-white/5 rounded-3xl pointer-events-none" />

            <div className="relative z-10 space-y-5">
              <span className="text-4xl sm:text-5xl animate-bounce inline-block">🎂✨💖</span>

              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight">
                Ready to Make Their Birthday{" "}
                <span className="loving-gradient-text">Unforgettable?</span>
              </h2>

              <p className="text-sm sm:text-base text-white/60 font-light max-w-md mx-auto leading-relaxed">
                Create an emotional memory that will make them smile the instant
                the clock strikes midnight.
              </p>

              <div className="pt-2">
                <Link
                  href="/create/birthday"
                  className="btn-primary text-base sm:text-lg px-10 py-5 inline-flex"
                >
                  <Sparkles className="w-5 h-5 shrink-0" />
                  <span>Start Crafting Your Card Now</span>
                  <ArrowRight className="w-5 h-5 shrink-0" />
                </Link>
              </div>

              <p className="text-xs text-white/30 pt-1">
                No account needed · Works on all devices · Completely free
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer className="border-t border-[var(--border)] py-12 px-4 bg-[var(--bg)]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="text-2xl">🐱</span>
                <span className="font-serif text-lg font-bold text-[var(--text-primary)]">
                  Wish<span className="loving-gradient-text">Cat</span>
                </span>
              </div>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed max-w-[200px]">
                Crafted for mobile joy, WhatsApp sharing, and unforgettable midnight moments.
              </p>
            </div>

            {/* Create */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)] mb-3">
                Create
              </h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/create/birthday" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">
                    Birthday Card
                  </Link>
                </li>
                <li>
                  <Link href="/create/anniversary" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">
                    Anniversary Card
                  </Link>
                </li>
                <li>
                  <Link href="/c/demo" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">
                    Live Demo
                  </Link>
                </li>
              </ul>
            </div>

            {/* Experience */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)] mb-3">
                Experience
              </h3>
              <ul className="space-y-2">
                <li>
                  <a href="#journey" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#messengers" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">
                    Delivery Cats
                  </a>
                </li>
                <li>
                  <a href="#countdown" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">
                    Midnight Clock
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="section-divider mb-6" />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
            <p>© {new Date().getFullYear()} WishCat — An Elevated Birthday Experience</p>
            <p className="flex items-center gap-1.5">
              Made with <Heart className="w-3 h-3 text-rose-500 fill-rose-500" /> for midnight magic
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
