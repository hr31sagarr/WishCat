"use client";

import React, { useState } from "react";
import { toPng } from "html-to-image";
import { Copy, Check, Download, Share2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface ShareModalProps {
  cardId: string;
  receiverName: string;
  occasion: string;
  isOpen: boolean;
  onClose?: () => void;
}

export function ShareModal({
  cardId,
  receiverName,
  occasion,
  isOpen,
  onClose,
}: ShareModalProps) {
  const [copied, setCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  if (!isOpen) return null;

  // Build the full shareable URL
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const cardUrl = `${origin}/c/${cardId}`;

  const shareText = `🐾 A special ${occasion} WishCat has arrived for ${receiverName}! Open your animated card here:`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`${shareText} ${cardUrl}`)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cardUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback prompt if clipboard API blocked
      window.prompt("Copy your WishCat link:", cardUrl);
    }
  };

  const handleDownloadImage = async () => {
    const cardNode = document.getElementById("wishcat-card-export");
    if (!cardNode) return;

    try {
      setIsDownloading(true);
      const dataUrl = await toPng(cardNode, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: "#ffffff",
      });

      const link = document.createElement("a");
      link.download = `WishCat-${receiverName.replace(/\s+/g, "-")}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Failed to export image:", err);
      alert("Could not export image directly on this browser. You can take a screenshot or share the link!");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]">
      <div className="w-full max-w-sm bg-white dark:bg-stone-900 rounded-3xl p-6 shadow-2xl border border-stone-200 dark:border-stone-800 text-stone-900 dark:text-white relative">
        {onClose && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 text-lg p-1"
          >
            ✕
          </button>
        )}

        <div className="text-center mb-5">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto mb-3 shadow-inner">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-black">Card is Ready to Send!</h3>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
            Send this magical link to {receiverName}
          </p>
        </div>

        {/* Link preview input */}
        <div className="flex items-center gap-2 p-2.5 rounded-2xl bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 mb-4">
          <input
            type="text"
            readOnly
            value={cardUrl}
            className="w-full bg-transparent text-xs font-mono text-stone-700 dark:text-stone-300 focus:outline-none select-all px-1"
          />
          <button
            onClick={handleCopy}
            className="shrink-0 p-2 rounded-xl bg-white dark:bg-stone-700 shadow-sm hover:bg-stone-50 active:scale-95 transition-all text-xs font-bold flex items-center gap-1 text-stone-800 dark:text-stone-100"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2.5">
          {/* WhatsApp Direct Share */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm shadow-lg shadow-green-600/20 active:scale-95 transition-all"
          >
            <Share2 className="w-4 h-4" />
            Share on WhatsApp
          </a>

          {/* Download As Image */}
          <Button
            variant="secondary"
            fullWidth
            size="md"
            onClick={handleDownloadImage}
            isLoading={isDownloading}
            leftIcon={<Download className="w-4 h-4 text-stone-600 dark:text-stone-300" />}
          >
            Download as Image (PNG)
          </Button>
        </div>
      </div>
    </div>
  );
}
