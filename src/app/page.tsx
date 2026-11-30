import { ExploreButton } from "@/components/ExploreButton";
import { HomeBrowser } from "@/components/HomeBrowser";
import { getAlbums, getArtists, getShows } from "@/lib/library";
import { TRACKS } from "@/lib/tracks";

export default function Home() {
  return (
    <>
      <div className="flex justify-end px-6 pt-6">
        <ExploreButton />
      </div>
      <HomeBrowser songs={TRACKS} albums={getAlbums()} artists={getArtists()} shows={getShows()} />
    </>
  );
}