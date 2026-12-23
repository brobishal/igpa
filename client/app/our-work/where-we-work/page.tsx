import type { Metadata } from "next";
import Image from "next/image";
import { Band, PageHero, SectionHead } from "@/components/site/blocks";
import { ProvinceExplorer } from "@/components/explorers/provinces";
import { Newsletter } from "@/components/site/newsletter";

export const metadata: Metadata = { title: "Where we work", description: "Federal, provincial and local work across Nepal." };

const LEVELS = [
  ["Federal", "Ministry of Industry, Commerce and Supplies; National Pride Projects across ministries; Nepal’s hydrological and meteorological services."],
  ["Provincial", "The provincial governments of Koshi, Madhesh, Lumbini and Karnali."],
  ["Local", "Damak, Mithila, Bhimeshwar, Waling, Tansen, Birendranagar and Tikapur municipalities; Biratnagar Metropolitan City; Siddharthanagar Municipality. Fieldwork also in Sindhupalchowk, Pokhara, Nepalgunj and Kathmandu."],
  ["Economic corridors", "Koshi Highway (Sunsari–Morang–Dharan), Siddhartha Highway (Rupandehi–Kaski), Mahendra Highway (Jhapa–Chitwan)."],
];

export default function WhereWeWork() {
  return (
    <>
      <PageHero crumbs={[{ label: "Our work", href: "/our-work" }, { label: "Where we work" }]} title="Federal, provincial and local" />
      <Band>
        <Image src="/maps/map-where-we-work-brand.png" alt="Map of Nepal showing provinces, fieldwork sites and highway corridors where the Institute has worked" width={1920} height={1080} sizes="(min-width: 1280px) 1024px, 100vw" loading="eager" className="mx-auto h-auto w-full max-w-5xl" />
        <ul className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate" aria-hidden="true">
          <li className="flex items-center gap-2"><span className="size-3 rounded-sm bg-[#e3bcb8]" />Provinces we have worked with</li>
          <li className="flex items-center gap-2"><span className="size-3 rounded-full bg-maroon" />Fieldwork sites</li>
          <li className="flex items-center gap-2"><span className="h-0.5 w-5 bg-ink" />Highway corridors</li>
        </ul>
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
