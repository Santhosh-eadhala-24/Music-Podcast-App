"use client";

import { useEffect, useMemo, useRef } from "react";
import { activeLine } from "@/lib/lrc";
import { getLyrics } from "@/lib/lyrics";
import type { Track } from "@/lib/types";
import { usePlayer } from "@/store/player";

export function Lyrics({ track }: { track: Track }) {
  const currentTime = usePlayer((s) => s.currentTime);
  const seek = usePlayer((s) => s.seek);
  const result = useMemo(() => getLyrics(track), [track]);
  const container = useRef<HTMLDivElement>(null);
  const lineRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const active = result ? activeLine(result.lines, currentTime) : -1;

  // Keep the current line in the middle of the box, without scrolling the whole page.
  useEffect(() => {
    const box = container.current;
    const line = lineRefs.current[active];
    if (!box || !line) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    box.scrollTo({
      top: line.offsetTop - box.clientHeight / 2 + line.clientHeight / 2,
      behavior: reduce ? "auto" : "smooth",
    });
  }, [active]);

  if (!result) {
    return <p className="text-sm text-white/60">Lyrics aren&apos;t available for podcast episodes.</p>;
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      {result.demo && (
        <p className="mb-2 text-xs text-white/50">Demo lyrics. Add real LRC text in src/lib/lyrics.ts.</p>
      )}
      <div ref={container} className="relative min-h-0 flex-1 overflow-y-auto py-24 scrollbar-none">
        <ul className="space-y-4 text-center md:text-left">
          {result.lines.map((line, i) => (
            <li key={`${line.time}-${i}`}>
              <button
                type="button"
                ref={(node) => {
                  lineRefs.current[i] = node;
                }}
                onClick={() => seek(line.time)}
                aria-current={i === active}
                className={`text-left text-2xl font-bold leading-snug transition-colors md:text-3xl ${
                  i === active
                    ? "text-white"
                    : i < active
                      ? "text-white/30 hover:text-white/60"
                      : "text-white/40 hover:text-white/70"
                }`}
              >
                {line.text || "♪"}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}