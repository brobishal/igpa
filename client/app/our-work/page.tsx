import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, FolderOpen, MapPin } from "lucide-react";
import { ArrowLink, Band, PageHero, SectionHead } from "@/components/site/blocks";
import { ProjectCard } from "@/components/site/cards";
import { FocusTiles } from "@/components/site/focus-tiles";
import { Newsletter } from "@/components/site/newsletter";
import { AREAS, PROJECTS, PUBS, projectsByDate } from "@/lib/content";

export const metadata: Metadata = { title: "Our work", description: "Six focus areas: how government decides and delivers." };

const EXPLORE = [
  { href: "/our-work/projects", label: "Projects", text: "Every assignment completed and under way, filterable by focus area.", icon: FolderOpen },
  { href: "/our-work/where-we-work", label: "Where we work", text: "Our work across federal, provincial and local government.", icon: MapPin },
  { href: "/publications", label: "Publications", text: "Research, briefs and commentary from each focus area.", icon: BookOpen },
];

export default function OurWork() {
  const stats = [
    { n: AREAS.length, label: "Focus areas" },
    { n: PROJECTS.length, label: "Projects" },
    { n: PUBS.length, label: "Publications" },
  ].filter((s) => s.n > 0);
  const recent = projectsByDate().slice(0, 3);

  return (
    <>
      <PageHero banner={{ src: "/hero/kathmandu-valley-sunrise.webp", position: "object-bottom" }} crumbs={[{ label: "Our work" }]}title="Six focus areas, one question: how government decides and delivers" lead="Each area brings together our research, dialogue and support to government, with the people who lead it." />

      <section aria-label="Our work in numbers" className="border-b bg-white">
        <dl className="wrap grid auto-cols-fr grid-flow-col divide-x divide-border">
          {stats.map((s) => (
            <div key={s.label} className="px-4 py-8 text-center md:py-10">
              <dd className="font-serif text-4xl leading-none font-bold text-maroon md:text-5xl">{s.n}</dd>
              <dt className="mt-3 text-sm font-medium text-slate">{s.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <Band tone="paper" id="focus-areas" className="scroll-mt-20">
        <SectionHead eyebrow="Focus areas" title="Where our research and advice are focused" text="Choose an area to see its questions, projects and publications." />
        <FocusTiles cards />
      </Band>

      <Band tone="white">
        <SectionHead eyebrow="Latest" title="Recent projects" href="/our-work/projects" linkText="All projects since 2022" />
        <div className="grid gap-x-8 gap-y-12 md:grid-cols-3">
          {recent.map((p) => (
            <ProjectCard key={p.slug} item={p} />
          ))}
        </div>
      </Band>

      <Band tone="paper">
        <SectionHead eyebrow="Explore" title="Go deeper into our work" />
        <ul className="grid gap-6 md:grid-cols-3">
          {EXPLORE.map(({ href, label, text, icon: Icon }) => (
            <li key={href} className="rounded-2xl border bg-white transition duration-300 hover:border-maroon/40 hover:shadow-xl hover:shadow-maroon/10 motion-safe:hover:-translate-y-1">
              <Link href={href} className="group flex h-full flex-col p-7">
                <span className="flex size-12 items-center justify-center rounded-xl bg-maroon/8 text-maroon transition-colors duration-300 group-hover:bg-maroon group-hover:text-white">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-serif text-xl font-semibold group-hover:text-maroon">{label}</h3>
                <p className="mt-2 mb-6 text-slate">{text}</p>
                <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-maroon">
                  Open <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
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
