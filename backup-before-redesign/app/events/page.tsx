import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { Band, PageHero, SectionHead } from "@/components/site/blocks";
import { Newsletter } from "@/components/site/newsletter";
import { EVENTS } from "@/content/site";

export const metadata: Metadata = { title: "Events", description: "Dialogues and roundtables." };

export default function Events() {
  return (
    <>
      <PageHero eyebrow="Events" crumbs={[{ label: "Events" }]} title="Dialogues and roundtables" lead="We bring officials, legislators, business and civil society to one table, on the same terms for all." />
      <Band id="upcoming">
        <SectionHead title="Upcoming" />
        <p className="rounded-2xl border border-dashed p-8 text-lg text-slate">No events are scheduled right now. <Link href="/subscribe" className="font-semibold text-maroon underline">Subscribe to event invitations</Link>.</p>
      </Band>
      <Band id="past" tone="paper">
        <SectionHead title="Past events" />
        <ul className="grid gap-4">
          {EVENTS.map((e) => (
            <li key={e.slug}>
              <Link href={`/events/${e.slug}`} className="group flex gap-5 rounded-2xl border bg-white p-5 transition hover:border-maroon/40 hover:shadow-lg">
                <span className="grid w-20 shrink-0 place-items-center self-start rounded-xl bg-maroon py-3 text-white">
                  <CalendarDays className="size-5" aria-hidden="true" />
                  <span className="mt-1 font-serif text-lg font-bold">{e.year}</span>
                </span>
                <span>
                  <span className="text-xs font-semibold tracking-wider text-maroon uppercase">{e.type}</span>
                  <span className="mt-1 block font-serif text-xl font-semibold group-hover:text-maroon">{e.title}</span>
                  <span className="mt-1 block text-sm text-slate">{e.place}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Band>
      <Newsletter />
    </>
  );
}
