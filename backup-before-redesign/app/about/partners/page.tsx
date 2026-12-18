import type { Metadata } from "next";
import { Band, PageHero } from "@/components/site/blocks";
import { Newsletter } from "@/components/site/newsletter";
import { PARTNERS } from "@/content/site";

export const metadata: Metadata = { title: "Partners", description: "Clients and partners since 2022." };

export default function Partners() {
  return (
    <>
      <PageHero eyebrow="Partners" crumbs={[{ label: "About", href: "/about" }, { label: "Partners" }]} title="Clients and partners since 2022" />
      <Band>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PARTNERS.map(([name, relation, line]) => (
            <li key={name} className="reveal rounded-2xl border p-6">
              <span className="text-xs font-semibold tracking-wider text-maroon uppercase">{relation}</span>
              <h2 className="mt-3 text-xl font-semibold">{name}</h2>
              <p className="mt-2 text-sm text-slate">{line}</p>
            </li>
          ))}
        </ul>
      </Band>
      <Newsletter />
    </>
  );
}
