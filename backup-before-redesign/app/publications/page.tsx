import type { Metadata } from "next";
import { Suspense } from "react";
import { Band, PageHero } from "@/components/site/blocks";
import { Library } from "@/components/explorers/library";
import { Newsletter } from "@/components/site/newsletter";

export const metadata: Metadata = { title: "Publications", description: "Research, briefs and commentary from the Institute." };

export default function Publications() {
  return (
    <>
      <PageHero eyebrow="Publications" crumbs={[{ label: "Publications" }]} title="Research, briefs and commentary" lead="Everything the Institute has published, searchable and filterable." />
      <Band>
        <Suspense fallback={<p>Loading publications…</p>}><Library /></Suspense>
      </Band>
      <Newsletter />
    </>
  );
}
