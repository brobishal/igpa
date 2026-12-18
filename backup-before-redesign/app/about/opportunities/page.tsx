import type { Metadata } from "next";
import { Band, PageHero } from "@/components/site/blocks";
import { Newsletter } from "@/components/site/newsletter";
import { SITE } from "@/content/site";

export const metadata: Metadata = { title: "Opportunities", description: "Work with the Institute." };

export default function Opportunities() {
  return (
    <>
      <PageHero eyebrow="Opportunities" crumbs={[{ label: "About", href: "/about" }, { label: "Opportunities" }]} title="Work with us" lead="We hire researchers, interns and consultants for specific assignments, and we welcome expressions of interest from researchers and practitioners working on Nepal’s governance and economy." />
      <Band>
        <p className="max-w-2xl rounded-2xl border border-dashed p-8 text-lg">
          There are no open positions at the moment. Send your CV and a short note on your interests to <a href={`mailto:${SITE.email}`} className="font-semibold text-maroon underline">{SITE.email}</a>, and we will keep it on file for the next assignment.
        </p>
      </Band>
      <Newsletter />
    </>
  );
}
