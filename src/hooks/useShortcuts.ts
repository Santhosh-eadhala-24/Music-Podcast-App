import { useEffect } from "react";
import { usePlayer } from "@/store/player";

interface ShortcutActions {
  toggleQueue: () => void;
  toggleExpanded: () => void;
}

/**
 * Space play/pause, ←/→ seek 5s, N next, P previous, M mute, S shuffle, R repeat,
 * Shift+↑/↓ volume, Q queue, E full screen player.
 */
export function useShortcuts({ toggleQueue, toggleExpanded }: ShortcutActions) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;

      const player = usePlayer.getState();
      const key = e.key.toLowerCase();

      if (e.key === " ") {
        if (target?.closest("button, a")) return; // let a focused button handle its own Space
        e.preventDefault();
        player.togglePlay();
      } else if (e.key === "ArrowRight") {
        player.seek(player.duration > 0 ? Math.min(player.duration, player.currentTime + 5) : player.currentTime + 5);
      } else if (e.key === "ArrowLeft") {
        player.seek(Math.max(0, player.currentTime - 5));
      } else if (e.shiftKey && e.key === "ArrowUp") {
        e.preventDefault();
        player.setVolume(player.volume + 0.05);
      } else if (e.shiftKey && e.key === "ArrowDown") {
        e.preventDefault();
        player.setVolume(player.volume - 0.05);
      } else if (!e.shiftKey && key === "n") {
        player.next();
      } else if (!e.shiftKey && key === "p") {
        player.previous();
      } else if (!e.shiftKey && key === "m") {
        player.setVolume(player.volume === 0 ? 0.8 : 0);
      } else if (!e.shiftKey && key === "s") {
        player.toggleShuffle();
      } else if (!e.shiftKey && key === "r") {
        player.cycleRepeat();
      } else if (!e.shiftKey && key === "q") {
        toggleQueue();
      } else if (!e.shiftKey && key === "e") {
        toggleExpanded();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [toggleQueue, toggleExpanded]);
}