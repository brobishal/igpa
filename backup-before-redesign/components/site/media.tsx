import Link from "next/link";
import { EPISODES, SHOW_SAMPLES, VIDEOS } from "@/content/site";
import { MediaCard } from "./cards";

function NothingYet() {
  return (
    <p className="text-lg text-slate">
      The first recordings are on their way. <Link href="/subscribe" className="font-semibold text-maroon underline">Subscribe to hear when they are out.</Link>
    </p>
  );
}

export function EpisodeGrid() {
  if (!SHOW_SAMPLES) return <NothingYet />;
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {EPISODES.map((e) => <MediaCard key={e.slug} type={`Podcast · Episode ${e.n}`} title={e.title} href={`/podcast/${e.slug}`} meta="How Nepal Decides · 35 min" />)}
    </div>
  );
}

export function VideoGrid() {
  if (!SHOW_SAMPLES) return <NothingYet />;
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {VIDEOS.map((v) => <MediaCard key={v.slug} tone="deep" type="Video" title={v.title} href={`/videos/${v.slug}`} meta={v.series} />)}
    </div>
  );
}
