import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mic, Play } from "lucide-react";
import { Band, SectionHead } from "@/components/site/blocks";
import { EPISODES, VIDEOS } from "@/content/site";

export function ListenWatch() {
  const episode = EPISODES[0];
  const videos = VIDEOS.slice(0, 2);
  if (!episode && !videos.length) return null;
  return (
    <Band tone="paper">
      <SectionHead eyebrow="Listen and watch" title="Conversations on how Nepal decides" text="With the people who make and apply policy." href="/listen" linkText="All episodes and videos" />
      <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        {/* Lead: the latest podcast episode, with the title on the cover. */}
        {episode && <article className="group relative isolate flex min-h-72 flex-col justify-between overflow-hidden rounded-2xl bg-maroon p-7 text-white transition duration-300 hover:shadow-xl hover:shadow-maroon/20 motion-safe:hover:-translate-y-1 md:p-10 lg:min-h-full">
          <Image src="/projects/data-driven-policymaking.jpg" alt="" fill sizes="(min-width: 1024px) 55vw, 100vw" className="-z-20 object-cover transition-transform duration-700 group-hover:scale-105" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-maroon via-maroon/80 to-maroon/55" />
          <div className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase">
              <Mic className="size-4" aria-hidden="true" /> Podcast · Episode {episode.n}
            </span>
          </div>
          <div className="mt-12">
            <h3 className="max-w-xl font-serif text-2xl leading-snug font-semibold text-balance md:text-4xl">
              <Link href={`/podcast/${episode.slug}`} className="after:absolute after:inset-0">{episode.title}</Link>
            </h3>
            <div className="mt-6 flex items-center gap-4">
              <span className="grid size-12 place-items-center rounded-full bg-white text-maroon transition-transform group-hover:scale-110">
                <Play className="ml-0.5 size-5 fill-current" aria-hidden="true" />
              </span>
              <span className="text-sm text-white/85">How Nepal Decides · 35 min</span>
            </div>
          </div>
        </article>}

        {/* Videos: compact rows beside the lead. */}
        <ul className="flex flex-col gap-6">
          {videos.map((v) => (
            <li key={v.slug} className="group relative flex flex-1 items-center gap-5 rounded-2xl border bg-white p-6 transition duration-300 hover:border-maroon/40 hover:shadow-xl hover:shadow-maroon/10 motion-safe:hover:-translate-y-1">
              <span className="relative block h-24 w-28 shrink-0 overflow-hidden rounded-lg bg-maroon sm:w-36">
                <span className="absolute inset-0 grid place-items-center" aria-hidden="true">
                  <span className="grid size-10 place-items-center rounded-full bg-white text-maroon shadow-md transition-transform group-hover:scale-110">
                    <Play className="ml-0.5 size-4 fill-current" />
                  </span>
                </span>
              </span>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em] text-maroon uppercase">
                  Video
                </p>
                <h3 className="mt-2 font-serif text-xl leading-snug font-semibold text-balance">
                  <Link href={`/videos/${v.slug}`} className="after:absolute after:inset-0 group-hover:text-maroon">{v.title}</Link>
                </h3>
                <p className="mt-1 text-sm text-slate">{v.series}</p>
              </div>
              <ArrowUpRight className="size-5 shrink-0 self-start text-maroon transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </li>
          ))}
        </ul>
      </div>
    </Band>
  );
}
