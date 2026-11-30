"use client";

import { ListMusic, Maximize2, Volume2, VolumeX } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { resumeAudioGraph } from "@/lib/audioGraph";
import { useDominantColor } from "@/hooks/useDominantColor";
import { useMediaSession } from "@/hooks/useMediaSession";
import { useShortcuts } from "@/hooks/useShortcuts";
import { useLibrary } from "@/store/library";
import { usePlayer } from "@/store/player";
import { ExpandedPlayer } from "./ExpandedPlayer";
import { Control, PlayerControls } from "./PlayerControls";
import { QueuePanel } from "./QueuePanel";
import { SeekBar } from "./SeekBar";

export function Player() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const lastRecorded = useRef<string | undefined>(undefined);
  const [queueOpen, setQueueOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const track = usePlayer((s) => (s.currentIndex >= 0 ? s.queue[s.currentIndex] : undefined));
  const isPlaying = usePlayer((s) => s.isPlaying);
  const volume = usePlayer((s) => s.volume);
  const seekTo = usePlayer((s) => s.seekTo);
  const { setPlaying, setTime, setDuration, next, clearSeek, setVolume } = usePlayer.getState();

  const src = track?.src;
  const trackId = track?.id;
  const color = useDominantColor(track?.cover);

  const toggleQueue = useCallback(() => setQueueOpen((v) => !v), []);
  const toggleExpanded = useCallback(() => setExpanded((v) => !v), []);
  const closeExpanded = useCallback(() => setExpanded(false), []);
  const closeQueue = useCallback(() => setQueueOpen(false), []);

  useShortcuts({ toggleQueue, toggleExpanded });
  useMediaSession(track, isPlaying);

  // Load what was saved last time (the stores skip automatic hydration to avoid a mismatch).
  useEffect(() => {
    void usePlayer.persist.rehydrate();
    void useLibrary.persist.rehydrate();
  }, []);

  // Count a play (for "Recently played" and "Made for you") when a new track starts.
  useEffect(() => {
    if (isPlaying && trackId && lastRecorded.current !== trackId) {
      lastRecorded.current = trackId;
      useLibrary.getState().recordPlay(trackId);
    }
  }, [isPlaying, trackId]);

  // Play or pause the audio element whenever the state or the track changes.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!src) {
      audio.pause();
      return;
    }
    if (isPlaying) {
      resumeAudioGraph(audio);
      audio.play().catch(() => setPlaying(false));
    } else {
      audio.pause();
    }
  }, [isPlaying, src, setPlaying]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  // Apply seek requests from the store.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || seekTo === null) return;
    audio.currentTime = seekTo;
    if (isPlaying) audio.play().catch(() => setPlaying(false));
    clearSeek();
  }, [seekTo, isPlaying, setPlaying, clearSeek]);

  return (
    <>
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => {
          if (Number.isFinite(e.currentTarget.duration)) setDuration(e.currentTarget.duration);
        }}
        onEnded={() => next(true)}
      />

      {/* A soft glow at the top of every page, tinted by the album art. */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-80"
        style={{ background: `linear-gradient(180deg, rgba(${color}, 0.35), transparent)` }}
      />

      {queueOpen && <QueuePanel onClose={closeQueue} />}
      {expanded && track && <ExpandedPlayer track={track} color={color} audioRef={audioRef} onClose={closeExpanded} />}

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-neutral-900 px-4 py-3 text-white">
        <div className="mx-auto grid max-w-5xl grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 sm:grid-cols-[1fr_2fr_1fr]">
          {/* Track info: opens the full screen player */}
          <button
            type="button"
            onClick={toggleExpanded}
            disabled={!track}
            aria-label="Open full screen player"
            className="flex min-w-0 items-center gap-3 rounded-lg text-left disabled:cursor-default"
          >
            {track && (
              <Image
                src={track.cover}
                alt=""
                width={48}
                height={48}
                className="size-12 shrink-0 rounded bg-white/10 object-cover"
              />
            )}
            <span className="min-w-0">
              <span className="block truncate text-sm font-medium">{track ? track.title : "Nothing playing"}</span>
              <span className="block truncate text-xs text-white/60">{track?.artist}</span>
            </span>
          </button>

          {/* Controls and seek bar */}
          <div className="flex flex-col items-center gap-1 sm:col-start-2 sm:row-start-1">
            <PlayerControls>
              <Control label="Queue" active={queueOpen} onClick={toggleQueue}>
                <ListMusic size={16} />
              </Control>
            </PlayerControls>
            <div className="hidden w-full sm:block">
              <SeekBar />
            </div>
          </div>

          {/* Volume and full screen */}
          <div className="hidden items-center justify-end gap-2 sm:flex">
            <Control label={volume === 0 ? "Unmute" : "Mute"} onClick={() => setVolume(volume === 0 ? 0.8 : 0)}>
              {volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </Control>
            <input
              type="range"
              aria-label="Volume"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="h-1 w-24 cursor-pointer accent-white"
            />
            <Control label="Full screen player" onClick={toggleExpanded} disabled={!track}>
              <Maximize2 size={16} />
            </Control>
          </div>

          <div className="col-span-2 sm:hidden">
            <SeekBar />
          </div>
        </div>
      </div>
    </>
  );
}