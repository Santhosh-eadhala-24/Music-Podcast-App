import { parseLrc } from "./lrc";
import type { LrcLine } from "./lrc";
import type { Track } from "./types";

/**
 * Real lyrics are copyrighted, so none are included. Add LRC text here, keyed by track id,
 * only for songs you have the right to use. Example:
 *   t1: "[00:12.00] first line\n[00:18.50] second line",
 */
export const LYRICS: Record<string, string> = {};

// Original demo lines, shown for every song that has no entry above.
const DEMO_LRC = `
[00:04.00] Welcome to the synced lyrics demo
[00:10.00] Each line lights up as the song plays
[00:16.00] Click any line to jump to that moment
[00:22.00] The player keeps going between pages
[00:28.00] Open the queue and drag to reorder
[00:34.00] Your playlists are saved on this device
[00:40.00] The colors come from the album cover
[00:46.00] The bars you see are the live audio
[00:52.00] Replace these lines with real lyrics
[00:58.00] Use an LRC file for songs you may use
[01:04.00] Timestamps are minutes and seconds
[01:10.00] Thanks for listening
`;

export interface LyricsResult {
  lines: LrcLine[];
  demo: boolean;
}

export function getLyrics(track: Track): LyricsResult | null {
  if (track.kind === "podcast") return null;
  const own = LYRICS[track.id];
  return own ? { lines: parseLrc(own), demo: false } : { lines: parseLrc(DEMO_LRC), demo: true };
}