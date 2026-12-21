import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Band, SectionHead } from "@/components/site/blocks";
import { PersonCard } from "@/components/site/cards";
import { getPerson, PEOPLE } from "@/lib/content";

// Only people with a real photo appear here, so the row never shows a placeholder.
const EXPERTS = ["manoj-paudel", "sambridh-ghimire", "anuj-tiwari", "tapendra-chand", "nischal-bhandari"];

export function Team() {
  const more = PEOPLE.length - EXPERTS.length;
  return (
    <Band tone="paper">
      <SectionHead eyebrow="Leadership" title="Our board of directors" href="/team/board-of-directors" linkText="Meet the board" />
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-6">
        {EXPERTS.map((slug) => <PersonCard key={slug} person={getPerson(slug)!} />)}
        <Link href="/team/board-of-directors" className="group flex aspect-[4/5] flex-col justify-between bg-maroon p-5 text-white transition duration-300 hover:bg-deep motion-safe:hover:-translate-y-1">
          <span className="font-serif text-5xl leading-none font-bold">+{more}</span>
          <span>
            <span className="block text-lg leading-snug font-semibold">more board members, staff and advisers</span>
            <span className="mt-4 flex size-9 items-center justify-center rounded-full bg-white text-maroon transition-transform group-hover:translate-x-1">
              <ArrowRight className="size-4" aria-hidden="true" />
            </span>
          </span>
        </Link>
      </div>
    </Band>
  );
}
