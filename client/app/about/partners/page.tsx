import type { Metadata } from "next";
import Image from "next/image";
import { Band, PageHero } from "@/components/site/blocks";
import { Newsletter } from "@/components/site/newsletter";
import { PARTNERS } from "@/content/site";

export const metadata: Metadata = { title: "Partners", description: "Our partners since 2022." };

export default function Partners() {
  return (
    <>
      <PageHero crumbs={[{ label: "About", href: "/about" }, { label: "Partners" }]} title="Our Partners" />
      <Band>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PARTNERS.map(([name, relation, line, logo]) => (
            <li key={name} className="rounded-2xl border p-6">
              {logo && <Image src={logo} alt="" width={400} height={200} sizes="200px" className="mb-4 h-auto w-48" />}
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
