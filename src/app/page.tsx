import React from "react";
import Link from "next/link";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { BirthdayCountdown } from "@/components/ui/BirthdayCountdown";
import { HeroInteractiveCardPreview } from "@/components/home/HeroInteractiveCardPreview";
import { CatSpotlightShowcase } from "@/components/home/CatSpotlightShowcase";
import { ExperienceWalkthrough } from "@/components/home/ExperienceWalkthrough";
import { TestimonialsWall } from "@/components/home/TestimonialsWall";
import { Sparkles, ArrowRight, ShieldCheck, Heart, Gift, Music, Cake, Star, Play, CheckCircle2 } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0e071c] via-[#090514] to-[#04020a] text-[#fdfcf9] flex flex-col selection:bg-rose-500/30 selection:text-pink-200 relative overflow-hidden">
      {/* ── RADIANT LOVING AURORAS & STARFIELD MESH ── */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[900px] h-[480px] bg-gradient-to-b from-rose-500/25 via-pink-500/18 to-transparent blur-[140px] pointer-events-none -z-10" />
      <div className="fixed top-1/4 right-0 w-[550px] h-[550px] bg-gradient-to-br from-purple-600/20 via-pink-600/15 to-transparent blur-[160px] pointer-events-none -z-10" />
      <div className="fixed bottom-0 left-0 w-[600px] h-[450px] bg-gradient-to-tr from-amber-500/18 via-rose-600/15 to-transparent blur-[160px] pointer-events-none -z-10" />

      {/* Subtle Starlight Dot Grid Overlay with Rose Tint */}
      <div
        className="fixed inset-0 pointer-events-none opacity-30 -z-10"
        style={{
          backgroundImage: "radial-gradient(rgba(244, 63, 94, 0.25) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* ── FLOATING GLASS PILL NAVBAR ── */}
      <div className="w-full max-w-5xl mx-auto px-4 pt-5 pb-3 sticky top-0 z-50">
        <header className="w-full backdrop-blur-2xl bg-[#120a22]/80 border border-pink-500/30 rounded-full px-5 py-3 sm:px-7 sm:py-3.5 flex items-center justify-between shadow-2xl shadow-rose-950/40">
          <Link href="/" className="flex items-center gap-2.5 select-none group">
            <span className="text-2xl transform group-hover:scale-125 group-hover:rotate-6 transition-all duration-300">🐱</span>
            <div>
              <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-white">
                Wish<span className="loving-gradient-text">Cat</span>
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-pink-100/80">
            <a href="#preview" className="hover:text-pink-300 transition-colors">
              Card Preview
            </a>
            <a href="#countdown" className="hover:text-pink-300 transition-colors">
              Midnight Clock
            </a>
            <a href="#messengers" className="hover:text-pink-300 transition-colors">
              Delivery Cats
            </a>
            <a href="#journey" className="hover:text-pink-300 transition-colors">
              How It Works
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/c/demo"
              className="text-xs font-bold text-pink-200 hover:text-white transition-colors flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-pink-400/35 hover:border-pink-400 bg-pink-500/15 shadow-sm"
            >
              <Play className="w-3 h-3 text-pink-400 fill-pink-400" />
              <span>Sample Reveal</span>
            </Link>
            <ThemeToggle />
          </div>
        </header>
      </div>

      {/* ── MAIN CONTENT ── */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-12 flex flex-col items-center text-center z-10">
        {/* Subtle Eyebrow Badge */}
        <div className="shimmer-badge inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-wide text-pink-200 border border-pink-400/40 mb-6 shadow-md shadow-rose-500/10">
          <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400 animate-pulse" />
          <span>The Midnight Birthday Experience • Crafted with Love</span>
        </div>

        {/* Master Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-bold tracking-tight leading-[1.1] max-w-4xl mb-6 text-white">
          An Unforgettable Birthday Reveal,{" "}
          <span className="loving-gradient-text italic font-serif">
            Unlocked at Midnight.
          </span>
        </h1>

        {/* Value Proposition Subhead */}
        <p className="text-base sm:text-xl text-pink-100/90 font-light max-w-2xl mb-8 leading-relaxed">
          Send a private, heartwarming digital celebration guarded by whimsical cats.
          Complete with wax seal unfolds, candle blowing, personal letters, and cherished memories.
        </p>

        {/* Primary & Secondary CTA Buttons */}
        <div className="w-full max-w-md flex flex-col sm:flex-row gap-3.5 mb-6">
          <Link
            href="/create/birthday"
            className="group flex-1 relative flex items-center justify-center gap-3 py-4 px-7 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 text-white font-bold text-base shadow-2xl shadow-rose-500/40 hover:shadow-rose-500/60 hover:scale-105 active:scale-95 transition-all text-center"
          >
            <Cake className="w-5 h-5 text-white group-hover:rotate-12 transition-transform" />
            <span>Design a Birthday Wish</span>
            <ArrowRight className="w-4 h-4 ml-auto text-white group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            href="/create/anniversary"
            className="group flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-[#160d26] border-2 border-pink-500/40 hover:border-pink-300 text-pink-200 font-bold text-sm shadow-lg hover:bg-pink-950/30 active:scale-95 transition-all text-center"
          >
            <Heart className="w-4 h-4 text-rose-400 group-hover:scale-125 transition-transform" />
            <span>Anniversary</span>
          </Link>
        </div>

        {/* Social Proof Bar */}
        <div className="flex items-center gap-3 text-xs text-pink-200/80 font-light mb-12">
          <div className="flex -space-x-2">
            <div className="w-6 h-6 rounded-full bg-rose-500/40 border border-rose-300 text-[10px] flex items-center justify-center">💖</div>
            <div className="w-6 h-6 rounded-full bg-pink-500/40 border border-pink-300 text-[10px] flex items-center justify-center">🎂</div>
            <div className="w-6 h-6 rounded-full bg-amber-500/40 border border-amber-300 text-[10px] flex items-center justify-center">🐱</div>
          </div>
          <span>10,000+ midnight surprises delivered • 100% free &amp; zero signup</span>
        </div>

        {/* ── HERO INTERACTIVE LIVE ENVELOPE SHOWCASE ── */}
        <div id="preview" className="w-full">
          <HeroInteractiveCardPreview />
        </div>

        {/* ── MIDNIGHT COUNTDOWN ENGINE ── */}
        <div id="countdown" className="w-full">
          <BirthdayCountdown />
        </div>

        {/* ── THE 5 ACTS OF MAGIC WALKTHROUGH ── */}
        <div id="journey" className="w-full">
          <ExperienceWalkthrough />
        </div>

        {/* ── FELINE MESSENGERS SHOWCASE ── */}
        <div id="messengers" className="w-full">
          <CatSpotlightShowcase />
        </div>

        {/* ── TESTIMONIALS & EMOTIONAL REACTION ── */}
        <TestimonialsWall />

        {/* ── ZERO-FRICTION PROMISES ── */}
        <section className="w-full max-w-4xl mx-auto my-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="flex items-center gap-3.5 p-4.5 rounded-2xl bg-gradient-to-br from-[#1c1033]/90 to-[#110722]/90 border border-emerald-400/30 shadow-[0_0_20px_rgba(52,211,153,0.1)] text-left">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-emerald-300" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Zero Signup or Password</p>
              <p className="text-[11px] text-pink-200/70">Ready in under 60 seconds</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4.5 rounded-2xl bg-gradient-to-br from-[#1c1033]/90 to-[#110722]/90 border border-purple-400/30 shadow-[0_0_20px_rgba(192,132,252,0.1)] text-left">
            <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-400/30 flex items-center justify-center shrink-0">
              <Music className="w-5 h-5 text-purple-300" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Interactive Audio Magic</p>
              <p className="text-[11px] text-pink-200/70">Chimes, meows &amp; ambient melodies</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4.5 rounded-2xl bg-gradient-to-br from-[#1c1033]/90 to-[#110722]/90 border border-rose-400/30 shadow-[0_0_20px_rgba(244,63,94,0.1)] text-left">
            <div className="w-10 h-10 rounded-xl bg-rose-500/15 border border-rose-400/30 flex items-center justify-center shrink-0">
              <Gift className="w-5 h-5 text-rose-300" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">100% Free Forever</p>
              <p className="text-[11px] text-pink-200/70">Zero ads, zero subscriptions</p>
            </div>
          </div>
        </section>

        {/* ── FINAL GRAND CALL TO ACTION BANNER ── */}
        <section className="w-full max-w-4xl mx-auto my-12 p-8 sm:p-14 rounded-3xl bg-gradient-to-br from-[#2c113e] via-[#1c0a2a] to-[#100618] border-2 border-pink-400/40 shadow-[0_0_60px_rgba(244,63,94,0.25)] relative overflow-hidden text-center">
          <div className="absolute top-0 right-0 w-80 h-80 bg-rose-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-4">
            <span className="text-4xl sm:text-5xl animate-bounce inline-block">🎂✨💖</span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight">
              Ready to Make Their Birthday <span className="loving-gradient-text">Unforgettable?</span>
            </h2>
            <p className="text-xs sm:text-base text-pink-100/80 font-light max-w-md mx-auto leading-relaxed">
              Create an emotional memory that will make them smile the instant the clock strikes midnight.
            </p>
            <div className="pt-4">
              <Link
                href="/create/birthday"
                className="inline-flex items-center gap-3 py-4.5 px-9 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 text-white font-bold text-base sm:text-lg shadow-2xl shadow-rose-500/40 hover:scale-105 active:scale-95 transition-all"
              >
                <span>Start Crafting Your Card Now</span>
                <ArrowRight className="w-5 h-5 text-white" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer className="w-full border-t border-white/5 py-8 px-4 text-center text-xs text-stone-500">
        <div className="max-w-md mx-auto space-y-2">
          <p className="font-serif font-bold text-stone-300">
            WishCat — An Elevated Birthday Experience
          </p>
          <p className="font-light text-stone-400">
            Crafted for mobile joy, WhatsApp sharing, and unforgettable memories.
          </p>
          <p className="text-[11px] text-stone-600">
            © {new Date().getFullYear()} WishCat. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
