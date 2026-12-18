import type { Metadata } from "next";
import { Band, PageHero } from "@/components/site/blocks";
import { SITE } from "@/content/site";

export const metadata: Metadata = { title: "Accessibility" };

export default function Accessibility() {
  return (
    <>
      <PageHero crumbs={[{ label: "Accessibility" }]} title="Accessibility" />
      <Band>
        <div className="grid max-w-2xl gap-4">
          <p>We aim for this website to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.</p>
          <p>If any part of it is hard to use, tell us at <a href={`mailto:${SITE.email}`} className="text-maroon underline">{SITE.email}</a> or {SITE.phone}.</p>
        </div>
      </Band>
    </>
  );
}
