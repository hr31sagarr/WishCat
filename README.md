# 🐱 WishCat — Personalized Animated Cat Wish Cards

> **Send a personalized birthday or anniversary wish card delivered by an original funny cat character in under 60 seconds.**

WishCat is a zero-signup, mobile-first web application built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Supabase**. Users create an animated wish card that is delivered by one of three original animated cat mascots. Each card gets a unique short shareable link with dynamic OpenGraph preview images (`next/og`) tailored for WhatsApp, Telegram, and Instagram sharing.

---

## ✨ Features

- ⚡ **Zero-Signup, 60-Second Flow**: Create and share a personalized card with zero friction.
- 📱 **Mobile-First & WhatsApp-Optimized**: Designed for touchscreens, WhatsApp in-app browser, low-end Android devices, and slow networks.
- 🐱 **3 Original Animated Cat Mascots (100% Non-Meme)**:
  - **Lord Whiskerfield (Judging Cat)**: Deadpan stare, arched eyebrow, sarcastic paw tap.
  - **Sir Bouncelot (Party Cat)**: Festive cone hat, dance bounce, streamers, and celebration chimes.
  - **Noodle the Calico (Sleepy Cat)**: Cozy cushion, nightcap, floating 'Zzz's, snore-to-wake yawn sequence.
- 📜 **72+ Cat-Crafted Wish Templates**:
  - 12+ templates per occasion (`birthday`, `anniversary`) and tone (`funny`, `emotional`, `roast`).
  - Dynamic template generator with `{name}`, `{age}`, and `{relation}` tokens plus custom editing.
- 🖼️ **4 Built-in Photo Frames**: Retro Polaroid, Cyber Neon, Golden Sparkle, and Pastel Blossom.
- 📷 **Client-Side Photo Compression**: Compresses photos on the user's device to `< 500 KB` using HTML5 Canvas before uploading.
- 🎉 **Celebratory Particles & Sound FX**: Canvas confetti, heart bursts, and zero-asset synthesized cat meows & purrs using the HTML5 Web Audio API.
- 🖼️ **Dynamic Social Previews (`opengraph-image.tsx`)**: High-res 1200x630 dynamic OpenGraph previews showing the cat mascot, recipient name, and occasion badge.
- 📤 **Multiple Sharing Options**: One-tap WhatsApp share (`wa.me`), copy to clipboard, and high-res PNG export (`html-to-image`).
- 🔒 **Data Privacy & Auto-Expiration**:
  - Cards and uploaded photos auto-delete permanently after 30 days via `/api/cron/cleanup`.
  - Supabase Row Level Security (RLS) protects writes; public can only read single cards by ID.
  - IP-based rate limiting on creation.
- 🌓 **Light & Dark Mode**: Persistent theme toggle with smooth transitions.
- 🌐 **PWA & Offline Support**: Web App Manifest and Service Worker caching app shell and previously viewed cards.
- 🔄 **Local Mock Fallback**: Runs and works completely out of the box even before configuring Supabase credentials!

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS v4
- **Database & Storage**: [Supabase](https://supabase.com/) (PostgreSQL + Storage)
- **Validation**: [Zod](https://zod.dev/)
- **Short IDs**: [nanoid](https://github.com/ai/nanoid)
- **Exporting**: [html-to-image](https://github.com/bubkoo/html-to-image)
- **Particles**: [canvas-confetti](https://www.npmjs.com/package/canvas-confetti)
- **Icons**: [lucide-react](https://lucide.dev/)

---

## 📁 Project Structure

```
Cat-Gamee/
├── public/
│   ├── manifest.json              # PWA web manifest
│   ├── sw.js                      # Offline caching service worker
│   └── icons/
│       └── icon.svg               # App icon
├── src/
│   ├── app/
│   │   ├── layout.tsx             # Root layout with ThemeProvider, SEO, Viewport
│   │   ├── page.tsx               # Mobile-first Landing Page
│   │   ├── globals.css            # Tailwind + custom cat animation keyframes
│   │   ├── create/
│   │   │   └── [occasion]/
│   │   │       └── page.tsx       # 4-step card creator wizard
│   │   ├── c/
│   │   │   └── [id]/
│   │   │       ├── page.tsx       # Receiver animated card page (Server-rendered)
│   │   │       ├── opengraph-image.tsx # Dynamic WhatsApp/Telegram rich preview
│   │   │       └── ReceiverActionButtons.tsx # WhatsApp, copy, PNG download
│   │   └── api/
│   │       ├── cards/
│   │       │   └── route.ts       # POST /api/cards (validation, rate limit, upload)
│   │       └── cron/
│   │           └── cleanup/
│   │               └── route.ts   # Vercel Cron route (30-day auto-expiry)
│   ├── components/
│   │   ├── cats/
│   │   │   ├── JudgingCat.tsx     # Animated Judging Cat SVG
│   │   │   ├── PartyCat.tsx       # Animated Party Cat SVG
│   │   │   ├── SleepyCat.tsx      # Animated Sleepy Cat SVG
│   │   │   └── CatRenderer.tsx    # Dynamic cat selector
│   │   ├── frames/
│   │   │   ├── PolaroidFrame.tsx  # Polaroid photo frame
│   │   │   ├── NeonGlowFrame.tsx  # Cyber neon frame
│   │   │   ├── SparkleFrame.tsx   # Golden sparkle frame
│   │   │   ├── FloralFrame.tsx    # Pastel floral frame
│   │   │   └── FrameRenderer.tsx  # Dynamic frame selector
│   │   ├── card/
│   │   │   ├── AnimatedCard.tsx   # Envelope reveal & full interactive card
│   │   │   ├── ConfettiBurst.tsx  # Confetti & heart particle cannons
│   │   │   └── SoundToggle.tsx    # Audio mute/unmute control
│   │   ├── creator/
│   │   │   ├── CreatorWizard.tsx  # Wizard coordinator
│   │   │   ├── StepProgress.tsx   # Step 1-4 progress indicator
│   │   │   ├── StepDetails.tsx    # Receiver details & tone
│   │   │   ├── StepWish.tsx       # Wish suggestions & custom editor
│   │   │   ├── StepCustomize.tsx  # Cat & frame picker + photo upload
│   │   │   └── StepPreview.tsx    # Live preview & publish trigger
│   │   ├── share/
│   │   │   └── ShareModal.tsx     # WhatsApp, link copy, PNG export modal
│   │   └── ui/
│   │       ├── Button.tsx         # Accessible tactile buttons
│   │       ├── Badge.tsx          # Tag badges
│   │       ├── ThemeToggle.tsx    # Light/Dark mode switcher
│   │       └── PrivacyNotice.tsx  # 30-day auto-delete guarantee
│   ├── context/
│   │   ├── CreatorContext.tsx     # Multi-step state machine & draft storage
│   │   └── ThemeContext.tsx       # Light & Dark theme state
│   ├── data/
│   │   └── templates.json         # 72+ wish templates (12 per occasion x tone)
│   ├── lib/
│   │   ├── audio.ts               # Web Audio API cat sound synthesizer
│   │   ├── compression.ts         # Client-side canvas image compressor (<500 KB)
│   │   ├── constants.ts           # Cats, frames, tones, occasions metadata
│   │   ├── ratelimit.ts           # IP sliding window rate limiter
│   │   ├── templates.ts           # Template interpolation engine
│   │   ├── validation.ts          # Zod validation schema
│   │   └── supabase/
│   │       ├── client.ts          # Browser Supabase client
│   │       ├── server.ts          # Server-side Supabase client
│   │       └── mock.ts            # Local in-memory store for development
│   └── types/
│       └── card.ts                # Core TypeScript definitions
├── supabase/
│   └── schema.sql                 # Complete SQL schema, RLS, and Storage setup
├── vercel.json                    # Cron job schedule configuration
└── .env.example                   # Environment variable template
```

---

## 🚀 Getting Started

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/your-username/wishcat.git
cd wishcat
npm install
```

### 2. Environment Configuration

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

> **Note**: WishCat includes an **in-memory fallback store**. You can start developing and testing the entire app immediately even before setting up Supabase!

### 3. Setup Supabase (Free Tier)

1. Create a project at [supabase.com](https://supabase.com/).
2. Open the **SQL Editor** in your Supabase dashboard.
3. Paste and run the contents of [`supabase/schema.sql`](supabase/schema.sql). This will:
   - Create the `cards` table with constraints and indexes.
   - Enable Row Level Security (RLS) with public read and service role write policies.
   - Create the public `card-photos` storage bucket.
   - Create the auto-cleanup function `delete_expired_cards()`.
4. Copy your project credentials from **Settings -> API**:
   - Project URL -> `NEXT_PUBLIC_SUPABASE_URL`
   - Anon Public Key -> `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - Service Role Key -> `SUPABASE_SERVICE_ROLE_KEY`
5. Paste them into `.env.local`.

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

---

## 🚢 Deploying to Vercel

1. Push your code to a GitHub repository.
2. Import the project into [Vercel](https://vercel.com).
3. In **Project Settings -> Environment Variables**, add:
   - `NEXT_PUBLIC_APP_URL` (e.g. `https://your-domain.vercel.app`)
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `CRON_SECRET` (any random secure string)
4. Click **Deploy**.
5. Vercel will automatically configure the daily cron job specified in `vercel.json` to call `/api/cron/cleanup` at 03:00 UTC.

---

## 🔮 What to Build Next (Roadmap)

1. **Cat Voice Customizer**: Allow senders to pick voice pitches (e.g., squeaky kitten, deep lazy purr, operatic meow).
2. **Interactive Scratch-Card / Claw Reveal**: Senders can add a "scratch to reveal" layer where receivers drag their finger to uncover the message like a cat scratching a post.
3. **Animated Stickers / Hats**: Add optional accessories for cats (sunglasses, flower crowns, gold chains).
4. **Multi-language Templates**: Add Spanish, Hindi, French, and Japanese wish templates.
5. **Sender Reaction Camera / Audio Note**: Allow receivers to send back a one-tap emoji reaction or a 5-second audio thank you without signup.

---

## 📄 License

MIT License — Built with love & purrs for celebrating birthdays and anniversaries everywhere.
