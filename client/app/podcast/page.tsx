import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EPISODES } from "@/content/site";
import { Band, PageHero, SectionHead } from "@/components/site/blocks";
import { EpisodeGrid } from "@/components/site/media";
import { Newsletter } from "@/components/site/newsletter";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Podcast", description: "A monthly conversation about how government makes choices and carries them out." };

export default function Podcast() {
  if (!EPISODES.length) notFound();
  return (
    <>
      <PageHero crumbs={[{ label: "Listen and watch", href: "/listen" }, { label: "Podcast" }]} title="How Nepal Decides" lead="A monthly conversation about how government makes choices and carries them out. Each episode takes one policy question with someone who has made, applied or studied the decision. In English and Nepali.">
        <Link href="/subscribe" className={cn(buttonVariants(), "mt-8 h-11 px-6")}>Get new episodes</Link>
      </PageHero>
      <Band><SectionHead title="Episodes" /><EpisodeGrid /></Band>
      <Newsletter />
    </>
  );
}
