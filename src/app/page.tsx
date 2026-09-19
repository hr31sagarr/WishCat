import React from "react";
import Link from "next/link";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { CatRenderer } from "@/components/cats/CatRenderer";
import { Sparkles, ArrowRight, Zap, ShieldCheck, HeartHandshake, Gift } from "lucide-react";
import { CAT_CHARACTERS } from "@/lib/constants";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#fdfbf7] dark:bg-[#0c0f17] text-stone-900 dark:text-stone-100 flex flex-col transition-colors duration-300">
      {/* Top Navbar */}
      <header className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-4 sm:py-6 flex items-center justify-between">
        <div className="flex items-center gap-2 select-none">
          <span className="text-3xl animate-bounce">🐱</span>
          <div>
            <span className="font-black text-xl sm:text-2xl tracking-tight bg-gradient-to-r from-orange-500 via-amber-500 to-rose-500 bg-clip-text text-transparent">
              WishCat
            </span>
            <span className="hidden sm:inline-block ml-2 text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400">
              Free & No Signup
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/c/demo"
            className="text-xs sm:text-sm font-bold text-stone-600 dark:text-stone-300 hover:text-amber-600 dark:hover:text-amber-400 transition-colors hidden xs:inline-block"
          >
            See Sample Card
          </Link>
          <ThemeToggle />
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-12 flex flex-col items-center text-center">
        {/* Quick Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-black bg-gradient-to-r from-amber-500/15 to-rose-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/25 mb-6 shadow-sm">
          <Zap className="w-4 h-4 text-amber-500 fill-amber-500" />
          <span>Zero Signup • Ready in 60 Seconds</span>
        </div>

        {/* Big Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.08] max-w-3xl mb-6">
          Send a Personalized Wish Delivered by a{" "}
          <span className="bg-gradient-to-r from-orange-500 via-amber-500 to-rose-500 bg-clip-text text-transparent underline decoration-amber-400/40 decoration-wavy underline-offset-8">
            Funny Cat
          </span>
        </h1>

        <p className="text-base sm:text-xl text-stone-600 dark:text-stone-300 max-w-2xl mb-10 leading-relaxed">
          Create an animated birthday or anniversary card in under a minute.
          Send the link via WhatsApp—they tap, the cat pops up, and confetti flies!
        </p>

        {/* Two Big Mobile-First Action Buttons */}
        <div className="w-full max-w-md grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-14">
          <Link
            href="/create/birthday"
            className="group relative flex items-center justify-center gap-3 py-4 sm:py-5 px-6 rounded-3xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-black text-lg sm:text-xl shadow-xl shadow-orange-500/30 hover:shadow-orange-500/45 hover:scale-[1.02] active:scale-95 transition-all text-center"
          >
            <span className="text-2xl group-hover:rotate-12 transition-transform">🎂</span>
            <span>Birthday</span>
            <ArrowRight className="w-5 h-5 ml-auto opacity-75 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            href="/create/anniversary"
            className="group relative flex items-center justify-center gap-3 py-4 sm:py-5 px-6 rounded-3xl bg-gradient-to-r from-rose-500 to-pink-500 text-white font-black text-lg sm:text-xl shadow-xl shadow-pink-500/30 hover:shadow-pink-500/45 hover:scale-[1.02] active:scale-95 transition-all text-center"
          >
            <span className="text-2xl group-hover:scale-125 transition-transform">💖</span>
            <span>Anniversary</span>
            <ArrowRight className="w-5 h-5 ml-auto opacity-75 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Meet The 3 Original Cats Section */}
        <section className="w-full my-8">
          <div className="text-center mb-8">
            <span className="text-xs font-black uppercase tracking-widest text-amber-600 dark:text-amber-400">
              Meet the Messengers
            </span>
            <h2 className="text-2xl sm:text-4xl font-black mt-1">
              3 Original Delivery Cats
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 mt-1">
              Tap any cat to hear their personality!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {CAT_CHARACTERS.map((cat) => (
              <div
                key={cat.id}
                className="bg-white/80 dark:bg-stone-900/80 backdrop-blur-sm rounded-3xl p-6 border-2 border-stone-200/80 dark:border-stone-800 shadow-lg flex flex-col items-center text-center transition-all hover:-translate-y-1"
              >
                <div className="w-36 h-36 flex items-center justify-center mb-3">
                  <CatRenderer catId={cat.id} className="w-full h-full" interactive={true} />
                </div>
                <h3 className="text-lg font-black text-stone-900 dark:text-white">
                  {cat.name}
                </h3>
                <span className="text-xs font-bold text-amber-600 dark:text-amber-400 mb-2">
                  {cat.tagline}
                </span>
                <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed mb-4">
                  {cat.description}
                </p>
                <div className="mt-auto w-full pt-3 border-t border-stone-100 dark:border-stone-800 text-[11px] font-semibold text-stone-600 dark:text-stone-400">
                  <span className="text-stone-400">Best for:</span> {cat.bestFor}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works (Under 60 Seconds) */}
        <section className="w-full my-12 py-10 px-4 rounded-3xl bg-stone-100/70 dark:bg-stone-900/40 border border-stone-200/60 dark:border-stone-800 max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-black mb-8">
            How WishCat Works in 3 Fast Steps
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
            <div className="space-y-2 p-4 rounded-2xl bg-white dark:bg-stone-800/80 border border-stone-200 dark:border-stone-700 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400 font-black flex items-center justify-center text-lg">
                1
              </div>
              <h3 className="font-bold text-base">Enter the Details</h3>
              <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                Add receiver&apos;s name, occasion, and your relation. Pick your vibe (funny, emotional, or roast).
              </p>
            </div>

            <div className="space-y-2 p-4 rounded-2xl bg-white dark:bg-stone-800/80 border border-stone-200 dark:border-stone-700 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 font-black flex items-center justify-center text-lg">
                2
              </div>
              <h3 className="font-bold text-base">Pick or Customize</h3>
              <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                Choose from 72+ cat-crafted wishes, pick a custom photo frame, and choose your mascot cat.
              </p>
            </div>

            <div className="space-y-2 p-4 rounded-2xl bg-white dark:bg-stone-800/80 border border-stone-200 dark:border-stone-700 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-pink-500/10 text-pink-600 dark:text-pink-400 font-black flex items-center justify-center text-lg">
                3
              </div>
              <h3 className="font-bold text-base">Share via WhatsApp</h3>
              <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                Get an instant link with rich preview images. They tap to watch the animated envelope unwrap!
              </p>
            </div>
          </div>
        </section>

        {/* Privacy & Fast Mobile Guarantees */}
        <section className="w-full max-w-4xl mx-auto my-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-sm text-left">
            <ShieldCheck className="w-6 h-6 text-emerald-500 shrink-0" />
            <div>
              <p className="text-xs font-bold">Zero-Login & Privacy</p>
              <p className="text-[11px] text-stone-500">Auto-deletes in 30 days</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-sm text-left">
            <Zap className="w-6 h-6 text-amber-500 shrink-0" />
            <div>
              <p className="text-xs font-bold">Fast On Low-End Networks</p>
              <p className="text-[11px] text-stone-500">Client-compressed &lt; 500 KB</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-sm text-left">
            <Gift className="w-6 h-6 text-rose-500 shrink-0" />
            <div>
              <p className="text-xs font-bold">100% Free Forever</p>
              <p className="text-[11px] text-stone-500">Zero subscriptions or ads</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-stone-200 dark:border-stone-800 py-8 px-4 text-center text-xs text-stone-500 dark:text-stone-400">
        <div className="max-w-md mx-auto space-y-2">
          <p className="font-bold text-stone-800 dark:text-stone-200">
            WishCat — Purr-fect Greeting Cards
          </p>
          <p>
            Crafted for mobile joy, WhatsApp sharing, and genuine laughter.
          </p>
          <p className="text-[11px] text-stone-400 dark:text-stone-600">
            © {new Date().getFullYear()} WishCat. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
