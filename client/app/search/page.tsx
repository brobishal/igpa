import type { Metadata } from "next";
import { Suspense } from "react";
import { Band, PageHero } from "@/components/site/blocks";
import { SearchResults } from "@/components/explorers/search";

export const metadata: Metadata = { title: "Search", robots: { index: false } };

export default function Search() {
  return (
    <>
      <PageHero crumbs={[{ label: "Search" }]} title="Search" />
      <Band><Suspense fallback={<p>Loading search…</p>}><SearchResults /></Suspense></Band>
    </>
  );
}
