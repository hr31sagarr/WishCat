import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Script from "next/script";
import { ThemeProvider } from "@/context/ThemeContext";
import { PwaRegister } from "@/components/PwaRegister";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fdfbf7" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0f17" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "https://wishcat.vercel.app"
  ),
  title: {
    default: "WishCat — Personalized Animated Cat Wish Cards",
    template: "%s | WishCat",
  },
  description:
    "Create and send personalized birthday and anniversary cards delivered by funny original animated cats. Fast, mobile-first, and zero signup.",
  manifest: "/manifest.json",
  icons: {
    icon: "/icons/icon.svg",
    apple: "/icons/icon.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "WishCat",
    title: "WishCat — Personalized Animated Cat Wish Cards",
    description:
      "Send delightful animated birthday and anniversary wish cards delivered by funny cats in under 60 seconds. Zero signup.",
  },
  twitter: {
    card: "summary_large_image",
    title: "WishCat — Personalized Animated Cat Wish Cards",
    description:
      "Send delightful animated birthday and anniversary wish cards delivered by funny cats in under 60 seconds.",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "WishCat",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`dark ${inter.variable} ${playfair.variable}`}>
      <head>
        {/* Inline script: apply dark class BEFORE first paint to prevent FOUC */}
        <Script
          id="theme-initializer"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('wishcat_theme');var d=document.documentElement;if(s==='light'){d.classList.remove('dark');}else{d.classList.add('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans selection:bg-amber-500 selection:text-white antialiased">
        <ThemeProvider>
          {children}
          <PwaRegister />
        </ThemeProvider>
      </body>
    </html>
  );
}
