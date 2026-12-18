import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLink, Band, PageHero, SectionHead } from "@/components/site/blocks";
import { PersonCard, ProjectCard } from "@/components/site/cards";
import { Newsletter } from "@/components/site/newsletter";
import { ShareBar } from "@/components/site/share";
import { getArea, getPerson, getProject, inArea, PROJECTS } from "@/lib/content";

export const dynamicParams = false;
export const generateStaticParams = () => PROJECTS.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: PageProps<"/our-work/projects/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  return { title: project?.title, description: project?.summary.slice(0, 155) };
}

export default async function ProjectPage({ params }: PageProps<"/our-work/projects/[slug]">) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const area = getArea(project.area)!;
  const related = PROJECTS.filter((p) => p.slug !== project.slug && inArea(p, area.slug)).slice(0, 3);
  const facts = [["Client", project.client], ["Period", project.period], ["Status", project.status], ["Where", project.where]].filter(([, v]) => v);
  const methodsTitle =
    project.slug === "weather-forecasting-pea" ? "Areas examined" : project.slug === "bank-sathi-guideline" ? "What Bank Sathi help farmers do" : "Methods";

  return (
    <>
      <PageHero eyebrow={area.name} crumbs={[{ label: "Our work", href: "/our-work" }, { label: "Projects", href: "/our-work/projects" }, { label: project.title }]} title={project.title}>
        <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border bg-rule sm:grid-cols-2 lg:grid-cols-4">
          {facts.map(([term, value]) => (
            <div key={term} className="bg-white p-5">
              <dt className="text-[0.6875rem] font-semibold tracking-[0.12em] text-slate uppercase">{term}</dt>
              <dd className="mt-1 font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </PageHero>
      <Band>
        <div className="grid justify-between gap-14 lg:grid-cols-[minmax(0,42rem)_20rem]">
          <div>
            <Image quality={90} src={project.image} alt="" width={1280} height={1024} sizes="(min-width: 1024px) 672px, 100vw" priority className="mb-8 aspect-[5/4] w-full rounded-2xl object-cover" />
            <p className="font-sans text-[1.1875rem] leading-[1.7]">{project.summary}</p>
            <h2 className="mt-10 mb-5 text-2xl font-bold">{methodsTitle}</h2>
            <ol className="grid gap-3">
              {project.methods.map((m, i) => (
                <li key={m} className="flex items-center gap-4 rounded-xl border p-4">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-maroon text-sm font-semibold text-white">{i + 1}</span>
                  {m}
                </li>
              ))}
            </ol>
            <h2 className="mt-10 mb-3 text-2xl font-bold">Outputs</h2>
            <p>Report prepared for {project.client.split(/[,;(]/)[0].trim()}; available on request.</p>
            <ArrowLink href="/contact" className="mt-2">Ask for it</ArrowLink>
          </div>
          <aside className="grid content-start gap-5">
            {project.map && (
              <div className="rounded-2xl border p-5">
                <h2 className="mb-3 font-sans text-xs font-semibold tracking-[0.12em] text-slate uppercase">Study area</h2>
                <Image src={`/maps/${project.map}`} alt={`Map: ${project.where}`} width={1100} height={650} sizes="320px" className="h-auto w-full" />
              </div>
            )}
            <div className="rounded-2xl border p-5">
              <h2 className="mb-2 font-sans text-xs font-semibold tracking-[0.12em] text-slate uppercase">Focus area</h2>
              <Link href={`/focus/${area.slug}`} className="font-semibold text-maroon hover:underline">{area.name}</Link>
            </div>
            <ShareBar title={project.title} />
          </aside>
        </div>
      </Band>
      <Band tone="paper">
        <SectionHead title="Team members who work in this area" />
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
          {area.experts.map((s) => <PersonCard key={s} person={getPerson(s)!} />)}
        </div>
      </Band>
      {related.length > 0 && (
        <Band>
          <SectionHead title="Related projects" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map((p) => <ProjectCard key={p.slug} item={p} />)}</div>
        </Band>
      )}
      <Newsletter />
    </>
  );
}
