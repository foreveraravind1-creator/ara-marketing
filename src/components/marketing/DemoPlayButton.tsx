"use client";

import React, { useState } from "react";
import { Play } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export default function DemoPlayButton() {
  const [clicked, setClicked] = useState(false);

  const handlePlay = () => {
    trackEvent("video_play_click");
    setClicked(true);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <button
        type="button"
        aria-label="Play 60-second synthetic walkthrough"
        onClick={handlePlay}
        className="flex h-14 w-14 items-center justify-center rounded-full border border-[#60A5FA]/40 bg-[#1E3A8A] text-white shadow-lg transition-colors duration-150 hover:bg-[#1D4ED8] sm:h-16 sm:w-16"
      >
        <Play size={24} fill="currentColor" className="ml-0.5" />
      </button>

      {clicked && (
        <span className="rounded border border-[#3B82F6]/40 bg-[#1E293B] px-3 py-1 font-mono text-[11px] text-[#60A5FA]">
          Walkthrough player ready — drop in your Loom or MP4 recording.
        </span>
      )}
    </div>
  );
}
