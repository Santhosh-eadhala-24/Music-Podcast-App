"use client";

import type { ReactNode } from "react";

interface ExploreButtonProps {
  children?: ReactNode;
  className?: string;
}

/** Scrolls down to the song list. */
export function ExploreButton({
  children = "Explore",
  className = "",
}: ExploreButtonProps) {
  const scrollToSongs = () => {
    document.getElementById("songs")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToSongs}
      className={`rounded-full bg-emerald-500 px-6 py-2.5 text-sm font-semibold text-black transition hover:bg-emerald-400 active:scale-95 ${className}`}
    >
      {children}
    </button>
  );
}