import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Band, PageHero, SectionHead } from "@/components/site/blocks";
import { Avatar, ProjectCard, PublicationCard } from "@/components/site/cards";
import { Newsletter } from "@/components/site/newsletter";
import { Badge } from "@/components/ui/badge";
import { SITE } from "@/content/site";
import { getArea, getPerson, PEOPLE, PROJECTS, PUBS } from "@/lib/content";

export const dynamicParams = false;
export const generateStaticParams = () => PEOPLE.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: PageProps<"/people/[slug]">): Promise<Metadata> {
  const person = getPerson((await params).slug);
  return { title: person?.name, description: person?.bio.slice(0, 155) };
}

export default async function PersonPage({ params }: PageProps<"/people/[slug]">) {
  const person = getPerson((await params).slug);
  if (!person) notFound();
  const pubs = PUBS.filter((p) => p.authors.includes(person.slug));
  const projects = PROJECTS.filter((p) => person.areas.includes(p.area)).slice(0, 3);
  const group = person.groups.includes("board") ? "Board of directors" : person.groups.includes("team") ? "Management and research team" : "Advisers and associates";
  const jsonLd = { "@context": "https://schema.org", "@type": "Person", name: person.name, jobTitle: person.role, worksFor: { "@type": "Organization", name: SITE.name } };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero eyebrow={group} crumbs={[{ label: "People", href: "/people" }, { label: person.name }]} title={person.name} lead={person.role} />
      <Band>
        <div className="grid gap-10 md:grid-cols-[16rem_1fr] lg:gap-16">
          <Avatar person={person} className="w-full max-w-64 self-start text-6xl" />
          <div className="max-w-2xl">
            <p className="font-serif text-[1.1875rem] leading-[1.7]">{person.bio}</p>
            {person.areas.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {person.areas.map((s) => (
                  <Badge key={s} variant="outline" render={<Link href={`/focus/${s}`} />} className="h-auto min-h-8 px-3 py-1 whitespace-normal">{getArea(s)!.name}</Badge>
                ))}
              </div>
            )}
          </div>
        </div>
      </Band>
      {pubs.length > 0 && (
        <Band tone="paper">
          <SectionHead title="Publications" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{pubs.map((p) => <PublicationCard key={p.slug} item={p} />)}</div>
        </Band>
      )}
      {projects.length > 0 && (
        <Band>
          <SectionHead title="Work in their areas" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{projects.map((p) => <ProjectCard key={p.slug} item={p} />)}</div>
        </Band>
      )}
      <Newsletter />
    </>
  );
}
