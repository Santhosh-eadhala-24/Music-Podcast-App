import { useEffect } from "react";
import type { Track } from "@/lib/types";
import { usePlayer } from "@/store/player";

/** Lets the keyboard's media keys, headphones and the lock screen control the player. */
export function useMediaSession(track: Track | undefined, isPlaying: boolean) {
  useEffect(() => {
    if (!("mediaSession" in navigator)) return;
    navigator.mediaSession.metadata = track
      ? new MediaMetadata({
          title: track.title,
          artist: track.artist,
          album: track.album,
          artwork: [{ src: new URL(track.cover, window.location.href).href }],
        })
      : null;
  }, [track]);

  useEffect(() => {
    if (!("mediaSession" in navigator)) return;
    navigator.mediaSession.playbackState = isPlaying ? "playing" : "paused";
  }, [isPlaying]);

  useEffect(() => {
    if (!("mediaSession" in navigator)) return;
    const session = navigator.mediaSession;
    const player = usePlayer.getState();
    const handlers: [MediaSessionAction, MediaSessionActionHandler][] = [
      ["play", () => player.setPlaying(true)],
      ["pause", () => player.setPlaying(false)],
      ["previoustrack", () => player.previous()],
      ["nexttrack", () => player.next()],
      ["seekto", (d) => d.seekTime !== undefined && player.seek(d.seekTime)],
      ["seekbackward", () => player.seek(Math.max(0, usePlayer.getState().currentTime - 10))],
      ["seekforward", () => player.seek(usePlayer.getState().currentTime + 10)],
    ];
    for (const [action, handler] of handlers) {
      try {
        session.setActionHandler(action, handler);
      } catch {
        // This browser doesn't support that action.
      }
    }
    return () => {
      for (const [action] of handlers) {
        try {
          session.setActionHandler(action, null);
        } catch {
          // Nothing to clean up.
        }
      }
    };
  }, []);
}