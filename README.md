# Music & Podcast Streaming App

A modern music and podcast streaming web application built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Zustand**, featuring uninterrupted cross-page playback, a real-time Web Audio visualizer, synced LRC lyrics, and dynamic album-art theming.

**Live Demo:** (https://music-podcast-app.vercel.app/)

## Features

- **Persistent Cross-Page Playback:** A single `<audio>` element lives in the root layout (`layout.tsx`), keeping playback uninterrupted as you navigate between pages, with play/pause, seek, volume, shuffle, and repeat (`off`, `all`, `one`).
- **Mini & Full-Screen Player:** Expand the bottom player bar into a full-screen view with large cover art, playback controls, a live frequency visualizer, and synced lyrics.
- **Real-Time Audio Visualizer:** Frequency bars rendered on an HTML `<canvas>` powered by the Web Audio API (`AnalyserNode`).
- **Synced Lyrics (LRC):** Parses LRC timestamps, auto-scrolls the active line to the center, and supports click-to-seek.
- **Dynamic Album-Art Theming:** Extracts the dominant color from the current cover art to dynamically tint the page glow and full-screen player.
- **Interactive Queue Management:** Drag-and-drop reordering, track removal, instant jump-to-track, **Play next**, and **Add to queue**.
- **Custom Playlists:** Create, rename, and delete playlists; add songs via the `⋮` track menu or drag-and-drop any song row onto the persistent playlist drop panel available across every page.
- **Library & Recommendations:** Browse **Songs**, **Albums**, **Artists**, and **Podcasts** with instant search and filters, plus **Recently played** and **Made for you** mixes generated from play counts.
- **Persistent State (`localStorage`):** Saves queue, volume, shuffle, repeat mode, playlists, and listening history across page reloads.
- **Keyboard Shortcuts & Media Session API:** Full keyboard navigation plus hardware media key and lock-screen controls via the Media Session API.
- **Responsive & Accessible UI:** Adaptive layout across screen sizes, loading skeletons, empty states, and `prefers-reduced-motion` support.

## Tech Stack

- **Framework:** Next.js (App Router), React, TypeScript
- **Styling:** Tailwind CSS
- **State Management:** Zustand (persisted to `localStorage`)
- **Web & Audio APIs:** HTML5 Audio, Web Audio API (`AnalyserNode`), HTML5 Canvas, Media Session API

## Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| `Space` | Play / Pause |
| `←` / `→` | Seek backward / forward 5s |
| `N` / `P` | Next / Previous track |
| `M` | Mute / Unmute |
| `S` | Toggle Shuffle |
| `R` | Cycle Repeat (`off` / `all` / `one`) |
| `Q` | Toggle Queue |
| `E` | Toggle Full-Screen Player |
| `Shift + ↑` / `Shift + ↓` | Volume up / down |

## Architecture & Project Structure

| Module | File(s) | Responsibility |
| --- | --- | --- |
| Player Store | `src/store/player.ts` | Playback state, active track, and queue logic |
| Library Store | `src/store/library.ts` | Playlists, play history, and play counts |
| Mini Player Bar | `src/components/Player.tsx` | `<audio>` element, playback side effects, and bottom bar |
| Full-Screen Player | `src/components/ExpandedPlayer.tsx` | Expanded player view with cover, visualizer, and lyrics |
| Audio Visualizer | `src/components/Visualizer.tsx`, `src/lib/audioGraph.ts` | Web Audio `AnalyserNode` setup and canvas frequency bars |
| Synced Lyrics | `src/components/Lyrics.tsx`, `src/lib/lrc.ts`, `src/lib/lyrics.ts` | LRC timestamp parsing and auto-scrolling lyrics UI |
| Dynamic Theme | `src/hooks/useDominantColor.ts`, `src/lib/color.ts` | Dominant color extraction from cover artwork |
| Controls & Media Keys | `src/hooks/useShortcuts.ts`, `src/hooks/useMediaSession.ts` | Keyboard shortcuts and Media Session API integration |
| Catalog Data | `src/lib/tracks.ts`, `src/lib/podcasts.ts` | Song and podcast metadata definitions |

The Zustand stores hold playback and library state. `Player.tsx` subscribes to the store and controls the `<audio>` element via React effects, while native audio events (`timeupdate`, `ended`) sync progress back to the store. Because `Player` is mounted inside `layout.tsx`, route transitions only swap page content without interrupting audio.

## Getting Started

### 1. Install Dependencies & Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 2. Quality & Build Checks

```bash
npm run lint          # Run ESLint
npx tsc --noEmit      # Type-check TypeScript
npm run build         # Create production build
```

## Adding Audio, Covers & Lyrics

- **Audio & Artwork:** Use royalty-free media only. Place audio files in `public/audio/` and cover images in `public/covers/`, then register them in `src/lib/tracks.ts` and `src/lib/podcasts.ts`.
- **Lyrics:** Demo LRC lyrics are included. Because commercial song lyrics are copyrighted, only add LRC timestamps in `src/lib/lyrics.ts` for tracks you have permission to use.
