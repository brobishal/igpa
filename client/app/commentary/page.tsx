import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Band, PageHero } from "@/components/site/blocks";
import { PublicationCard } from "@/components/site/cards";
import { Newsletter } from "@/components/site/newsletter";
import { isCommentary, PUBS } from "@/lib/content";

export const metadata: Metadata = { title: "Commentary", description: "Opinion and short analysis." };

export default function Commentary() {
  if (!PUBS.some(isCommentary)) notFound();
  return (
    <>
      <PageHero crumbs={[{ label: "Publications", href: "/publications" }, { label: "Commentary" }]} title="Opinion and short analysis" lead="Arguments on how Nepal is governed, in English and Nepali." />
      <Band><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{PUBS.filter(isCommentary).map((p) => <PublicationCard key={p.slug} item={p} />)}</div></Band>
      <Newsletter />
    </>
  );
}
