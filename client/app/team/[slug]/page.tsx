import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Band, PageHero, SectionHead } from "@/components/site/blocks";
import { Avatar, PersonCard, ProjectCard, PublicationCard } from "@/components/site/cards";
import { Newsletter } from "@/components/site/newsletter";
import { Badge } from "@/components/ui/badge";
import { SITE } from "@/content/site";
import { PRESENTATIONS } from "@/content/data";
import { getArea, getPerson, PEOPLE, PROJECTS, PUBS } from "@/lib/content";

export const dynamicParams = false;
export const generateStaticParams = () => PEOPLE.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: PageProps<"/team/[slug]">): Promise<Metadata> {
  const person = getPerson((await params).slug);
  return { title: person?.name, description: person?.bio.slice(0, 155) };
}

export default async function PersonPage({ params }: PageProps<"/team/[slug]">) {
  const person = getPerson((await params).slug);
  if (!person) notFound();
  const pubs = PUBS.filter((p) => p.authors.includes(person.slug));
  const talks = PRESENTATIONS.filter((t) => t.person === person.slug);
  const projects = PROJECTS.filter((p) => person.areas.includes(p.area)).slice(0, 3);
  const key = person.groups.includes("board") ? "board" : person.groups.includes("team") ? "team" : "advisers";
  const group = { board: "Board of directors", team: "Management and research team", advisers: "Advisers and associates" }[key];
  const colleagues = PEOPLE.filter((p) => p.slug !== person.slug && p.groups.includes(key)).slice(0, 5);
  // The first sentence of a bio states the person's qualification or post; the rest reads as a list of experience.
  const [headline, ...experience] = person.bio.split(/(?<=\.)\s+(?=[A-Z])/);
  const jsonLd = { "@context": "https://schema.org", "@type": "Person", name: person.name, jobTitle: person.role, worksFor: { "@type": "Organization", name: SITE.name } };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        eyebrow={group}
        crumbs={[{ label: "Team", href: "/team" }, { label: person.name }]}
        title={person.name}
        lead={person.role}
        media={
          <div className="relative mr-4 mb-4 w-full max-w-72 md:max-w-none">
            <span aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 bg-maroon" />
            <Avatar person={person} eager sizes="(min-width: 1024px) 384px, 320px" className="w-full bg-white text-7xl" />
          </div>
        }
      >
        <p className="mt-8 max-w-2xl border-l-4 border-ochre pl-5 font-serif text-xl leading-relaxed md:text-2xl">{headline}</p>
        {person.areas.length > 0 && (
          <div className="mt-8">
            <h2 className="mb-3 font-sans text-xs font-semibold tracking-[0.12em] text-slate uppercase">Areas of work</h2>
            <ul className="flex flex-wrap gap-2">
              {person.areas.map((s) => (
                <li key={s}>
                  <Badge variant="outline" render={<Link href={`/focus/${s}`} />} className="h-auto min-h-9 bg-white px-4 py-1.5 text-sm whitespace-normal hover:border-maroon hover:text-maroon">{getArea(s)!.name}</Badge>
                </li>
              ))}
            </ul>
          </div>
        )}
      </PageHero>
      {experience.length > 0 && (
        <Band>
          <div className="grid gap-6 border-t-2 border-maroon pt-5 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <h2 className="text-[1.75rem] leading-tight font-bold md:text-4xl">Experience</h2>
            <ul>
              {experience.map((line) => (
                <li key={line} className="flex gap-4 border-b py-5 text-lg leading-relaxed first:pt-0">
                  <span aria-hidden="true" className="mt-2.5 size-2 shrink-0 bg-ochre" />
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </Band>
      )}
      {pubs.length > 0 && (
        <Band tone="paper">
          <SectionHead title="Publications" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{pubs.map((p) => <PublicationCard key={p.slug} item={p} />)}</div>
        </Band>
      )}
      {talks.length > 0 && (
        <Band>
          <SectionHead title="Presentation" />
          <ul className="grid max-w-3xl gap-4">
            {talks.map((t) => <li key={t.citation} className="border-l-4 border-ochre pl-5 text-lg leading-relaxed">{t.citation}</li>)}
          </ul>
        </Band>
      )}
      {projects.length > 0 && (
        <Band>
          <SectionHead title="Work in their areas" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{projects.map((p) => <ProjectCard key={p.slug} item={p} />)}</div>
        </Band>
      )}
      {colleagues.length > 0 && (
        <Band>
          <SectionHead title={group} href={key === "board" ? "/team/board-of-directors" : key === "advisers" ? "/team/advisers-and-associates" : "/team"} linkText="Whole team" />
          <ul className="grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3 lg:grid-cols-5">
            {colleagues.map((p) => <li key={p.slug}><PersonCard person={p} /></li>)}
          </ul>
        </Band>
      )}
      <Newsletter />
    </>
  );
}
