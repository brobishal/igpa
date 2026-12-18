import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLink, Band, PageHero } from "@/components/site/blocks";
import { Newsletter } from "@/components/site/newsletter";
import { EVENTS } from "@/content/site";

export const dynamicParams = false;
export const generateStaticParams = () => EVENTS.map((e) => ({ slug: e.slug }));

export async function generateMetadata({ params }: PageProps<"/events/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: EVENTS.find((e) => e.slug === slug)?.title };
}

export default async function EventPage({ params }: PageProps<"/events/[slug]">) {
  const { slug } = await params;
  const event = EVENTS.find((e) => e.slug === slug);
  if (!event) notFound();
  return (
    <>
      <PageHero eyebrow={`${event.type} · ${event.year}`} crumbs={[{ label: "Events", href: "/events" }, { label: event.title }]} title={event.title} lead={event.place} />
      <Band>
        <p className="max-w-2xl font-serif text-[1.1875rem] leading-[1.7]">{event.note}</p>
        <ArrowLink href={event.project ? `/our-work/projects/${event.project}` : "/events"} className="mt-6">
          {event.project ? "Read about the project" : "All events"}
        </ArrowLink>
      </Band>
      <Newsletter />
    </>
  );
}
