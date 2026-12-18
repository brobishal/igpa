import type { Metadata } from "next";
import { ArrowLink, Band, PageHero } from "@/components/site/blocks";
import { FocusTiles } from "@/components/site/focus-tiles";
import { Newsletter } from "@/components/site/newsletter";

export const metadata: Metadata = { title: "Our work", description: "Six focus areas: how government decides and delivers." };

export default function OurWork() {
  return (
    <>
      <PageHero eyebrow="Our work" crumbs={[{ label: "Our work" }]} title="Six focus areas, one question: how government decides and delivers" lead="Each area brings together our research, dialogue and support to government, with the people who lead it." />
      <Band>
        <FocusTiles />
        <div className="mt-10 flex flex-wrap gap-8">
          <ArrowLink href="/our-work/projects">All projects since 2022</ArrowLink>
          <ArrowLink href="/our-work/where-we-work">Where we work</ArrowLink>
        </div>
      </Band>
      <Newsletter />
    </>
  );
}
