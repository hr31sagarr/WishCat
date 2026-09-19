"use client";

import React, { useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { soundManager } from "@/lib/audio";

export function SoundToggle({ className = "" }: { className?: string }) {
  const [muted, setMuted] = useState(soundManager.isMuted);

  const toggle = () => {
    soundManager.isMuted = !soundManager.isMuted;
    setMuted(soundManager.isMuted);
    if (!soundManager.isMuted) {
      soundManager.playMeow();
    }
  };

  return (
    <button
      onClick={toggle}
      type="button"
      title={muted ? "Unmute cat sounds" : "Mute cat sounds"}
      aria-label={muted ? "Unmute cat sounds" : "Mute cat sounds"}
      className={`p-2 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700 active:scale-95 transition-all shadow-sm border border-stone-200 dark:border-stone-700 ${className}`}
    >
      {muted ? <VolumeX className="w-4 h-4 text-stone-400" /> : <Volume2 className="w-4 h-4 text-amber-500" />}
    </button>
  );
}
