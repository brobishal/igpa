import type { Metadata } from "next";
import { Band, PageHero } from "@/components/site/blocks";
import { VideoGrid } from "@/components/site/media";
import { Newsletter } from "@/components/site/newsletter";

export const metadata: Metadata = { title: "Videos", description: "Explainers and recorded dialogues." };

export default function Videos() {
  return (
    <>
      <PageHero eyebrow="Videos" crumbs={[{ label: "Listen and watch", href: "/listen" }, { label: "Videos" }]} title="Explainers and recorded dialogues" lead="Talks, explainers and recorded dialogues on how government decides and delivers." />
      <Band><VideoGrid /></Band>
      <Newsletter />
    </>
  );
}
