"use client";

import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";
import type { RefObject } from "react";
import { lighten } from "@/lib/color";
import type { Track } from "@/lib/types";
import { Lyrics } from "./Lyrics";
import { PlayerControls } from "./PlayerControls";
import { SeekBar } from "./SeekBar";
import { Visualizer } from "./Visualizer";

interface ExpandedPlayerProps {
  track: Track;
  color: string; // "r, g, b" taken from the album art
  audioRef: RefObject<HTMLAudioElement | null>;
  onClose: () => void;
}

export function ExpandedPlayer({ track, color, audioRef, onClose }: ExpandedPlayerProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-label="Now playing"
      className="fixed inset-0 z-55 overflow-y-auto text-white"
      style={{ background: `linear-gradient(180deg, rgba(${color}, 0.65) 0%, #0a0a0a 75%)` }}
    >
      <button
        type="button"
        onClick={onClose}
        autoFocus
        aria-label="Close full screen player"
        className="absolute left-4 top-4 z-10 flex size-10 items-center justify-center rounded-full bg-black/30 hover:bg-black/50"
      >
        <ChevronDown size={22} />
      </button>

      <div className="mx-auto flex min-h-full max-w-5xl flex-col gap-8 px-6 pb-10 pt-20 md:flex-row md:items-center md:gap-12 md:py-10">
        <div className="mx-auto flex w-full max-w-sm flex-col items-center gap-5 md:mx-0">
          <Image
            src={track.cover}
            alt={`Cover of ${track.title}`}
            width={320}
            height={320}
            className="aspect-square w-full max-w-72 rounded-xl object-cover shadow-2xl md:max-w-xs"
          />
          <div className="w-full text-center">
            <h2 className="truncate text-xl font-bold">{track.title}</h2>
            <p className="truncate text-sm text-white/70">{track.artist}</p>
          </div>
          <SeekBar />
          <PlayerControls size="lg" />
          <Visualizer audioRef={audioRef} color={lighten(color, 0.4)} />
          <p className="text-center text-xs text-white/40">
            Space play · ←/→ seek · N/P next, previous · M mute · S shuffle · R repeat · Q queue · Esc close
          </p>
        </div>

        <div className="h-[55vh] min-h-0 flex-1 md:h-[70vh]">
          <Lyrics track={track} />
        </div>
      </div>
    </div>
  );
}