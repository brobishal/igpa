import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Band, PageHero, SectionHead } from "@/components/site/blocks";
import { PersonCard, ProjectCard, PublicationCard } from "@/components/site/cards";
import { Flagship } from "@/components/site/flagship";
import { Newsletter } from "@/components/site/newsletter";
import { buttonVariants } from "@/components/ui/button";
import { AREAS, getArea, getPerson, inArea, PROJECTS, PUBS } from "@/lib/content";
import { cn } from "@/lib/utils";

export const dynamicParams = false;
export const generateStaticParams = () => AREAS.map((a) => ({ area: a.slug }));

export async function generateMetadata({ params }: PageProps<"/focus/[area]">): Promise<Metadata> {
  const area = getArea((await params).area);
  return { title: area?.name, description: area?.line };
}

export default async function FocusArea({ params }: PageProps<"/focus/[area]">) {
  const area = getArea((await params).area);
  if (!area) notFound();
  const projects = PROJECTS.filter((p) => inArea(p, area.slug));
  const pubs = PUBS.filter((p) => inArea(p, area.slug));

  return (
    <>
      <PageHero eyebrow="Focus area" crumbs={[{ label: "Our work", href: "/our-work" }, { label: area.name }]} title={area.name} lead={area.intro} />
      <Band>
        <SectionHead title="Questions we work on" />
        <ol className="grid gap-6 md:grid-cols-3">
          {area.qs.map((q, i) => (
            <li key={q} className="reveal rounded-2xl border-t-4 border-maroon bg-paper p-6">
              <span className="font-serif text-4xl text-maroon">{i + 1}</span>
              <h3 className="mt-4 text-xl leading-snug font-semibold">{q}</h3>
            </li>
          ))}
        </ol>
      </Band>
      {area.slug === "technology" && <Flagship />}
      <Band tone="paper">
        <SectionHead title="Lead experts" />
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
          {area.experts.map((slug) => <PersonCard key={slug} person={getPerson(slug)!} />)}
        </div>
      </Band>
      <Band>
        <SectionHead title="Projects" />
        {projects.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{projects.map((p) => <ProjectCard key={p.slug} item={p} />)}</div>
        ) : (
          <p className="max-w-xl text-lg text-slate">Our research programme in this area is being built. Subscribe to hear when the first studies are published.</p>
        )}
      </Band>
      {pubs.length > 0 && (
        <Band tone="paper">
          <SectionHead title="Publications and commentary" href={`/publications?area=${area.slug}`} linkText="See all in this area" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{pubs.slice(0, 6).map((p) => <PublicationCard key={p.slug} item={p} />)}</div>
        </Band>
      )}
      <Band className="py-10 md:py-12">
        <div className="flex flex-wrap items-center gap-3">
          <strong className="mr-2 font-serif text-lg">Follow this area</strong>
          <Link href="/subscribe" className={cn(buttonVariants({ variant: "outline" }), "h-10 px-4")}>Email alerts</Link>
          <a href="/feed.xml" className={cn(buttonVariants({ variant: "outline" }), "h-10 px-4")}>RSS feed</a>
        </div>
      </Band>
      <Newsletter />
    </>
  );
}
