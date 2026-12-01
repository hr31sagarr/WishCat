import type { Metadata } from "next";
import {
  Nunito,
  Fraunces,
  Caveat,
} from "next/font/google";
import Providers from "@/components/layout/Providers";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-sans-loaded",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  axes: ["SOFT"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-handwriting",
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "WishCat — Adorable 3D Love Letters & Carrier Pigeon Cards",
  description:
    "Send warm, wax-sealed 3D birthday, anniversary, and love letters carried across the clouds by a cute carrier pigeon — with live countdowns and heartfelt keepsakes.",
  openGraph: {
    title: "WishCat — Adorable 3D Letters Made With Love",
    description:
      "Craft wax-sealed 3D greeting cards delivered across the clouds by a cute carrier pigeon.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "WishCat — Adorable 3D Letters Made With Love",
    description:
      "Send warm, wax-sealed 3D greeting cards carried by a cute carrier pigeon.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${nunito.variable} ${fraunces.variable} ${caveat.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased selection:bg-[#EB6F82]/25 selection:text-[#3B2624]">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
