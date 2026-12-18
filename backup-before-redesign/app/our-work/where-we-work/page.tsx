import type { Metadata } from "next";
import Image from "next/image";
import { Band, PageHero, SectionHead } from "@/components/site/blocks";
import { ProvinceExplorer } from "@/components/explorers/provinces";
import { Newsletter } from "@/components/site/newsletter";

export const metadata: Metadata = { title: "Where we work", description: "Federal, provincial and local work across Nepal." };

const LEVELS = [
  ["Federal", "Ministry of Industry, Commerce and Supplies; National Pride Projects across ministries; Nepal’s hydrological and meteorological services."],
  ["Provincial", "The provincial governments of Koshi, Madhesh, Lumbini and Karnali."],
  ["Local", "Fieldwork in Sindhupalchowk, Pokhara, Nepalgunj and Kathmandu."],
  ["Economic corridors", "Koshi Highway (Sunsari–Morang–Dharan), Siddhartha Highway (Rupandehi–Kaski), Mahendra Highway (Jhapa–Chitwan)."],
];

export default function WhereWeWork() {
  return (
    <>
      <PageHero eyebrow="Where we work" crumbs={[{ label: "Our work", href: "/our-work" }, { label: "Where we work" }]} title="Federal, provincial and local" />
      <Band>
        <Image src="/maps/map-nepal.png" alt="Map of Nepal showing provinces, fieldwork sites and highway corridors where the Institute has worked" width={1200} height={700} sizes="(min-width: 1280px) 1024px, 100vw" loading="eager" className="mx-auto h-auto w-full max-w-5xl" />
        <dl className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {LEVELS.map(([term, text]) => (
            <div key={term} className="border-t-2 border-maroon pt-4">
              <dt className="font-serif text-lg font-semibold">{term}</dt>
              <dd className="mt-2 text-sm text-slate">{text}</dd>
            </div>
          ))}
        </dl>
      </Band>
      <Band tone="paper">
        <SectionHead title="Projects by province" />
        <ProvinceExplorer />
      </Band>
      <Newsletter />
    </>
  );
}
