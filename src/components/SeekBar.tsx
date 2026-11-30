"use client";

import { formatTime } from "@/lib/format";
import { usePlayer } from "@/store/player";

export function SeekBar() {
  const track = usePlayer((s) => (s.currentIndex >= 0 ? s.queue[s.currentIndex] : undefined));
  const currentTime = usePlayer((s) => s.currentTime);
  const duration = usePlayer((s) => s.duration);
  const seek = usePlayer((s) => s.seek);
  const total = duration || track?.duration || 0;

  return (
    <div className="flex w-full items-center gap-2 text-xs tabular-nums text-white/60">
      <span className="w-10 text-right">{formatTime(currentTime)}</span>
      <input
        type="range"
        aria-label="Seek"
        min={0}
        max={total}
        step={0.1}
        value={Math.min(currentTime, total)}
        disabled={!track}
        onChange={(e) => seek(Number(e.target.value))}
        className="h-1 flex-1 cursor-pointer accent-white disabled:cursor-default"
      />
      <span className="w-10">{formatTime(total)}</span>
    </div>
  );
}