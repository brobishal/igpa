import type { Metadata } from "next";
import { Band, PageHero, SectionHead } from "@/components/site/blocks";
import { PersonCard } from "@/components/site/cards";
import { Newsletter } from "@/components/site/newsletter";
import { PEOPLE } from "@/lib/content";

export const metadata: Metadata = { title: "People", description: "Board of directors, management and research team, advisers and associates." };

const GROUPS = [["board", "Board of directors"], ["team", "Management and research team"], ["advisers", "Advisers and associates"]] as const;

export default function People() {
  return (
    <>
      <PageHero eyebrow="People" crumbs={[{ label: "People" }]} title="Our people" lead="Researchers, practitioners, lawyers, economists and former senior officials who have worked inside the institutions we study." />
      {GROUPS.map(([key, title], i) => (
        <Band key={key} id={key} tone={i % 2 ? "paper" : "white"}>
          <SectionHead title={title} />
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4 lg:grid-cols-6">
            {PEOPLE.filter((p) => p.groups.includes(key)).map((p) => (
              <PersonCard key={p.slug} person={p} role={key === "board" && p.slug === "sambridh-ghimire" ? "Director" : p.role} />
            ))}
          </div>
        </Band>
      ))}
      <Newsletter />
    </>
  );
}
