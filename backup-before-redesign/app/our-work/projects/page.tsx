import type { Metadata } from "next";
import { ArrowLink, Band, PageHero } from "@/components/site/blocks";
import { ProjectExplorer } from "@/components/explorers/projects";
import { Newsletter } from "@/components/site/newsletter";

export const metadata: Metadata = { title: "Projects", description: "Assignments since 2022 for ministries, provincial governments and development partners." };

export default function Projects() {
  return (
    <>
      <PageHero eyebrow="Projects" crumbs={[{ label: "Our work", href: "/our-work" }, { label: "Projects" }]} title="Assignments since 2022" lead="Research, analysis and support for ministries, provincial governments and development partners.">
        <ArrowLink href="/our-work/where-we-work" className="mt-6">See them by province</ArrowLink>
      </PageHero>
      <Band><ProjectExplorer /></Band>
      <Newsletter />
    </>
  );
}
