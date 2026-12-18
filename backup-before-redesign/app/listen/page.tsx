import type { Metadata } from "next";
import { Band, PageHero, SectionHead } from "@/components/site/blocks";
import { EpisodeGrid, VideoGrid } from "@/components/site/media";
import { Newsletter } from "@/components/site/newsletter";

export const metadata: Metadata = { title: "Listen and watch", description: "Podcast and videos on how Nepal decides." };

export default function Listen() {
  return (
    <>
      <PageHero eyebrow="Listen and watch" crumbs={[{ label: "Listen and watch" }]} title="Conversations on how Nepal decides" lead="A monthly podcast, short explainers and full recordings of our dialogues." />
      <Band><SectionHead title="Podcast" href="/podcast" linkText="About the podcast" /><EpisodeGrid /></Band>
      <Band tone="paper"><SectionHead title="Videos" href="/videos" linkText="All videos" /><VideoGrid /></Band>
      <Newsletter />
    </>
  );
}
