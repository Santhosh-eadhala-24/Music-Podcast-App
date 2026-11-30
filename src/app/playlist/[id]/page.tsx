import { Suspense } from "react";
import { PlaylistView } from "@/components/PlaylistView";
import { TrackRowsSkeleton } from "@/components/Skeleton";

export default function PlaylistPage({ params }: PageProps<"/playlist/[id]">) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl p-6">
          <TrackRowsSkeleton />
        </div>
      }
    >
      <PlaylistView params={params} />
    </Suspense>
  );
}