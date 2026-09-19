"use client";

import React, { useState } from "react";
import { toPng } from "html-to-image";
import { WishCard } from "@/types/card";
import { Share2, Copy, Check, Download } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function ReceiverActionButtons({ card }: { card: WishCard }) {
  const [copied, setCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const cardUrl = `${origin}/c/${card.id}`;

  const shareText = `🐾 A special ${card.occasion} WishCat for ${card.receiver_name}! Open it here:`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`${shareText} ${cardUrl}`)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cardUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt("Copy link:", cardUrl);
    }
  };

  const handleDownload = async () => {
    const node = document.getElementById("wishcat-card-export");
    if (!node) {
      alert("Please open the card first before downloading!");
      return;
    }

    try {
      setIsDownloading(true);
      const dataUrl = await toPng(node, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: "#ffffff",
      });

      const link = document.createElement("a");
      link.download = `WishCat-${card.receiver_name.replace(/\s+/g, "-")}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Export error:", err);
      alert("Could not export image directly on this browser. You can take a screenshot!");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="grid grid-cols-2 gap-2">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 py-3 px-3 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs sm:text-sm shadow-md shadow-green-600/20 active:scale-95 transition-all text-center"
        >
          <Share2 className="w-4 h-4" />
          Share to WhatsApp
        </a>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center justify-center gap-1.5 py-3 px-3 rounded-2xl bg-stone-200/80 dark:bg-stone-800 text-stone-800 dark:text-stone-100 font-bold text-xs sm:text-sm hover:bg-stone-300 dark:hover:bg-stone-700 active:scale-95 transition-all text-center"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
          {copied ? "Link Copied!" : "Copy Link"}
        </button>
      </div>

      <Button
        variant="secondary"
        fullWidth
        size="md"
        onClick={handleDownload}
        isLoading={isDownloading}
        leftIcon={<Download className="w-4 h-4 text-stone-500" />}
      >
        Download Card as Image (PNG)
      </Button>
    </div>
  );
}
