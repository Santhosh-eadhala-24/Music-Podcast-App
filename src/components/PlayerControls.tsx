"use client";

import { Pause, Play, Repeat, Repeat1, Shuffle, SkipBack, SkipForward } from "lucide-react";
import type { ReactNode } from "react";
import { usePlayer } from "@/store/player";

interface ControlProps {
  label: string;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  children: ReactNode;
}

export function Control({ label, onClick, active, disabled, children }: ControlProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      aria-pressed={active}
      className={`flex size-9 items-center justify-center rounded-full transition-colors hover:text-white disabled:opacity-40 ${
        active ? "text-emerald-400 hover:text-emerald-300" : "text-white/70"
      }`}
    >
      {children}
    </button>
  );
}

interface PlayerControlsProps {
  size?: "md" | "lg";
  children?: ReactNode; // extra buttons shown after repeat
}

export function PlayerControls({ size = "md", children }: PlayerControlsProps) {
  const hasTrack = usePlayer((s) => s.currentIndex >= 0);
  const isPlaying = usePlayer((s) => s.isPlaying);
  const shuffle = usePlayer((s) => s.shuffle);
  const repeat = usePlayer((s) => s.repeat);
  const { togglePlay, next, previous, toggleShuffle, cycleRepeat } = usePlayer.getState();

  return (
    <div className="flex items-center gap-1">
      <Control label="Shuffle" active={shuffle} onClick={toggleShuffle}>
        <Shuffle size={16} />
      </Control>
      <Control label="Previous" onClick={previous} disabled={!hasTrack}>
        <SkipBack size={size === "lg" ? 22 : 18} />
      </Control>
      <button
        type="button"
        onClick={togglePlay}
        disabled={!hasTrack}
        aria-label={isPlaying ? "Pause" : "Play"}
        className={`mx-1 flex items-center justify-center rounded-full bg-white text-black transition-transform hover:scale-105 disabled:opacity-40 ${
          size === "lg" ? "size-14" : "size-10"
        }`}
      >
        {isPlaying ? <Pause size={size === "lg" ? 24 : 18} /> : <Play size={size === "lg" ? 24 : 18} />}
      </button>
      <Control label="Next" onClick={() => next()} disabled={!hasTrack}>
        <SkipForward size={size === "lg" ? 22 : 18} />
      </Control>
      <Control
        label={repeat === "off" ? "Repeat off" : repeat === "all" ? "Repeat all" : "Repeat one"}
        active={repeat !== "off"}
        onClick={cycleRepeat}
      >
        {repeat === "one" ? <Repeat1 size={16} /> : <Repeat size={16} />}
      </Control>
      {children}
    </div>
  );
}