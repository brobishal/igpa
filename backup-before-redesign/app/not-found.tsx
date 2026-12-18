import type { Metadata } from "next";
import { ArrowLink, Band, PageHero } from "@/components/site/blocks";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <PageHero crumbs={[{ label: "Not found" }]} title="Page not found" lead="The page may have moved. Try the search, or start from our publications." />
      <Band>
        <div className="flex flex-wrap gap-8">
          <ArrowLink href="/search">Search the site</ArrowLink>
          <ArrowLink href="/publications">Publications</ArrowLink>
        </div>
      </Band>
    </>
  );
}
