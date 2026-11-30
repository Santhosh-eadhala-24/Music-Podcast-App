# Music & Podcast Streaming App

A music and podcast player built with Next.js (App Router), TypeScript, Tailwind CSS and zustand.

Live demo: _add your Vercel link here_

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

Checks: `npm run lint`, `npx tsc --noEmit`, `npm run build`.

## Features

- **Persistent player**: one `<audio>` element lives in the root layout, so playback never restarts when you change pages. Play/pause, seek, volume, shuffle, repeat (off, all, one).
- **Mini and full screen player**: the bottom bar expands into a full screen view with a large cover, controls, a live visualizer and synced lyrics.
- **Visualizer**: frequency bars drawn on a canvas from a Web Audio `AnalyserNode`.
- **Synced lyrics**: LRC timestamps, the current line scrolls to the middle, click a line to seek. Demo lyrics are included. Real lyrics are copyrighted, so add LRC text only for songs you may use, in `src/lib/lyrics.ts`.
- **Theme from album art**: the main color of the cover tints the page glow and the full screen player.
- **Queue**: drag to reorder, remove, jump to a track, "Play next" and "Add to queue".
- **Playlists**: create, rename, delete. Add songs from the ⋮ menu on any song, or drag a song row onto a playlist (a drop panel appears on every page). Remove songs on the playlist page.
- **Library**: Songs, Albums, Artists and Podcasts with instant search and filters, plus "Recently played" and "Made for you" (built from play counts).
- **Saved on reload**: queue, volume, shuffle, repeat, playlists and play history are stored in `localStorage`.
- **Keyboard and media keys**: Space play/pause, ←/→ seek 5s, N next, P previous, M mute, S shuffle, R repeat, Q queue, E full screen, Shift+↑/↓ volume. Media keys and the lock screen work through the Media Session API.
- **Responsive layout**, loading skeletons, empty states, and reduced-motion support.

## How it works

| Piece | File |
| --- | --- |
| Playback state and queue logic | `src/store/player.ts` |
| Playlists, history, play counts | `src/store/library.ts` |
| Audio element, effects, bar | `src/components/Player.tsx` |
| Full screen view | `src/components/ExpandedPlayer.tsx` |
| Visualizer and audio graph | `src/components/Visualizer.tsx`, `src/lib/audioGraph.ts` |
| Lyrics | `src/components/Lyrics.tsx`, `src/lib/lrc.ts`, `src/lib/lyrics.ts` |
| Album-art color | `src/hooks/useDominantColor.ts`, `src/lib/color.ts` |
| Shortcuts and media keys | `src/hooks/useShortcuts.ts`, `src/hooks/useMediaSession.ts` |
| Track data | `src/lib/tracks.ts`, `src/lib/podcasts.ts` |

The stores are zustand stores. The Player component reads them and drives the audio element through effects, and the audio events (`timeupdate`, `ended`) write back to the store. Because the Player sits in `layout.tsx`, page changes only swap the page content.

## Audio and licenses

Tracks must be royalty-free. Put audio in `public/audio/` and covers in `public/covers/`, then list them in `src/lib/tracks.ts` and `src/lib/podcasts.ts`.

