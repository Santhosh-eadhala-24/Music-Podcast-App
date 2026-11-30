"use client";

import { ListMusic, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { getTrack } from "@/lib/library";
import { useLibrary } from "@/store/library";

const TRACK_TYPE = "application/x-track-id";

/** While a song row is being dragged, shows your playlists as drop targets on any page. */
export function PlaylistDropTray() {
  const [dragging, setDragging] = useState(false);
  const [over, setOver] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const playlists = useLibrary((s) => s.playlists);

  useEffect(() => {
    const onStart = (e: DragEvent) => {
      const row = (e.target as HTMLElement | null)?.closest?.("[data-track-id]");
      // Wait one tick: changing the page inside dragstart can cancel the drag in some browsers.
      if (row) window.setTimeout(() => setDragging(true), 0);
    };
    const onEnd = () => {
      setDragging(false);
      setOver(null);
    };
    document.addEventListener("dragstart", onStart);
    document.addEventListener("dragend", onEnd);
    document.addEventListener("drop", onEnd);
    return () => {
      document.removeEventListener("dragstart", onStart);
      document.removeEventListener("dragend", onEnd);
      document.removeEventListener("drop", onEnd);
    };
  }, []);

  function drop(e: React.DragEvent, playlistId: string | null) {
    e.preventDefault();
    const trackId = e.dataTransfer.getData(TRACK_TYPE);
    if (!trackId) return;
    const library = useLibrary.getState();
    const id = playlistId ?? library.createPlaylist("");
    const already = library.playlists.find((p) => p.id === id)?.trackIds.includes(trackId);
    library.addToPlaylist(id, trackId);
    const name = useLibrary.getState().playlists.find((p) => p.id === id)?.name ?? "playlist";
    const title = getTrack(trackId)?.title ?? "Song";
    setNotice(already ? `${title} is already in ${name}` : `Added ${title} to ${name}`);
    window.setTimeout(() => setNotice(null), 2200);
  }

  function target(id: string | null) {
    return {
      onDragOver: (e: React.DragEvent) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = "copy";
      },
      onDragEnter: () => setOver(id ?? "new"),
      onDragLeave: () => setOver((current) => (current === (id ?? "new") ? null : current)),
      onDrop: (e: React.DragEvent) => drop(e, id),
    };
  }

  const row = (active: boolean) =>
    `flex items-center gap-2 rounded-lg border border-dashed px-3 py-2.5 text-sm transition-colors ${
      active ? "border-emerald-500 bg-emerald-500/20 text-white" : "border-white/20 text-white/70"
    }`;

  return (
    <>
      {dragging && (
        <div
          role="region"
          aria-label="Drop a song on a playlist"
          className="fixed right-4 top-20 z-65 w-64 rounded-2xl border border-white/15 bg-neutral-900/95 p-3 shadow-2xl backdrop-blur"
        >
          <p className="mb-2 text-xs uppercase tracking-widest text-white/50">Drop on a playlist</p>
          <ul className="max-h-72 space-y-1.5 overflow-y-auto">
            {playlists.map((p) => (
              <li key={p.id}>
                <div {...target(p.id)} className={row(over === p.id)}>
                  <ListMusic size={16} className="shrink-0" />
                  <span className="truncate">{p.name}</span>
                </div>
              </li>
            ))}
            <li>
              <div {...target(null)} className={row(over === "new")}>
                <Plus size={16} className="shrink-0" />
                <span>New playlist</span>
              </div>
            </li>
          </ul>
        </div>
      )}
      {notice && (
        <div
          role="status"
          className="fixed bottom-28 left-1/2 z-65 -translate-x-1/2 rounded-full bg-neutral-800 px-4 py-2 text-sm shadow-lg"
        >
          {notice}
        </div>
      )}
    </>
  );
}