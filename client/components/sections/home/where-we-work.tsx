import Image from "next/image";
import { ArrowLink, Band, Eyebrow } from "@/components/site/blocks";

const PLACES = [
  ["Federal", "Ministries and National Pride Projects"],
  ["Provincial", "Koshi, Madhesh, Lumbini and Karnali"],
  ["Fieldwork", "Sindhupalchowk to Nepalgunj"],
  ["Corridors", "Three highway corridors"],
];

export function WhereWeWork() {
  return (
    <Band>
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <Eyebrow>Where we work</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold md:text-4xl">Federal, provincial and local</h2>
          <p className="mt-4 text-lg text-slate">Our work reaches every level of government.</p>
          <ul className="mt-6 space-y-3 text-slate">
            {PLACES.map(([label, text]) => (
              <li key={label} className="flex items-baseline gap-4 border-t border-ink/10 pt-3">
                <span className="w-28 shrink-0 text-sm font-semibold tracking-wide text-maroon uppercase">{label}</span>
                <span>{text}</span>
              </li>
            ))}
          </ul>
          <ArrowLink href="/our-work/where-we-work" className="mt-8">Explore projects by province</ArrowLink>
        </div>
        <div>
          
          <Image src="/maps/map-where-we-work-brand.png" alt="Map of Nepal. Koshi, Madhesh, Lumbini and Karnali are shaded; dots mark fieldwork sites; lines trace three highway corridors." width={1920} height={1080} sizes="(min-width: 1024px) 700px, 100vw" className="h-auto w-full" />
          <ul className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate" aria-hidden="true">
            <li className="flex items-center gap-2"><span className="size-3 rounded-sm bg-[#e3bcb8]" />Provinces we have worked with</li>
            <li className="flex items-center gap-2"><span className="size-3 rounded-full bg-maroon" />Fieldwork sites</li>
            <li className="flex items-center gap-2"><span className="h-0.5 w-5 bg-ink" />Highway corridors</li>
          </ul>
        </div>
      </div>
    </Band>
  );
}
