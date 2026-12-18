import type { Metadata } from "next";
import { Band, PageHero, SectionHead } from "@/components/site/blocks";
import { PersonCard } from "@/components/site/cards";
import { Newsletter } from "@/components/site/newsletter";
import { SITE } from "@/content/site";
import { AREAS, getPerson } from "@/lib/content";

export const metadata: Metadata = { title: "For media", description: "Experts for comment." };

export default function Media() {
  return (
    <>
      <PageHero eyebrow="For media" crumbs={[{ label: "About", href: "/about" }, { label: "For media" }]} title="Experts for comment" lead="Our researchers and advisers comment on governance, public finance, investment, trade, federalism, diplomacy, inclusion and development policy, in English and Nepali.">
        <p className="mt-6">For interviews: <a href={`mailto:${SITE.email}`} className="font-semibold text-maroon underline">{SITE.email}</a> · {SITE.phone}</p>
      </PageHero>
      {AREAS.map((area, i) => (
        <Band key={area.slug} tone={i % 2 ? "paper" : "white"} className="py-10 md:py-14">
          <SectionHead title={area.name} />
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4 lg:grid-cols-6">{area.experts.map((s) => <PersonCard key={s} person={getPerson(s)!} />)}</div>
        </Band>
      ))}
      <Newsletter />
    </>
  );
}
