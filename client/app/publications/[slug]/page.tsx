import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Download } from "lucide-react";
import { Band, PageHero, SectionHead } from "@/components/site/blocks";
import { Avatar, ProjectCard } from "@/components/site/cards";
import { Newsletter } from "@/components/site/newsletter";
import { CopyButton, ShareBar } from "@/components/site/share";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { SITE } from "@/content/site";
import { getArea, getPerson, getProject, getPublication, isCommentary, PUBS } from "@/lib/content";
import { cn } from "@/lib/utils";

// Full text for each report. Publications without an entry show their summary only.
const REPORTS: Record<string, { pages: number; keyPoints: string[]; topics: string[]; project: string }> = {
};

export const dynamicParams = false;
export const generateStaticParams = () => PUBS.filter((p) => !isCommentary(p)).map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: PageProps<"/publications/[slug]">): Promise<Metadata> {
  const item = getPublication((await params).slug);
  if (!item) return {};
  return {
    title: item.title,
    description: item.summary?.slice(0, 155),
    // Read by Google Scholar.
    other: {
      citation_title: item.title,
      citation_author: item.authors.map((a) => getPerson(a)!.name),
      citation_publication_date: String(item.year),
    },
  };
}

export default async function PublicationPage({ params }: PageProps<"/publications/[slug]">) {
  const item = getPublication((await params).slug);
  if (!item || isCommentary(item)) notFound();
  const area = getArea(item.area)!;
  const report = REPORTS[item.slug];
  const authors = item.authors.map((a) => getPerson(a)!);
  const project = report && getProject(report.project);
  const cited = authors.map((a) => { const parts = a.name.split(" "); return `${parts.at(-1)}, ${parts[0][0]}.`; }).join(", ");
  const citation = `${cited} (${item.year}). ${item.title}. ${SITE.name}, Kathmandu.`;

  return (
    <>
      <PageHero eyebrow={`${item.type} · ${area.name}`} crumbs={[{ label: "Publications", href: "/publications" }, { label: item.title }]} title={item.title} lead={item.summary}>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          {authors.map((a) => (
            <Link key={a.slug} href={`/team/${a.slug}`} className="flex items-center gap-3 font-semibold hover:text-maroon">
              <Avatar person={a} className="aspect-square w-11 rounded-full text-sm" />{a.name}
            </Link>
          ))}
          <span className="text-slate">{item.date}{report && ` · ${report.pages} pages`}</span>
        </div>
      </PageHero>

      <Band>
        {item.image && (
          <Image quality={90} src={item.image} alt="" width={1280} height={720} loading="eager" sizes="(min-width: 1280px) 1216px, 100vw" className="mb-12 aspect-video w-full rounded-2xl object-cover md:mb-16 md:aspect-[3/1]" />
        )}
        <article className="grid justify-between gap-14 lg:grid-cols-[minmax(0,44rem)_20rem]">
          <div>
            {report && (
              <>
                <section>
                  <h2 className="border-t-2 border-maroon pt-5 text-2xl font-bold md:text-3xl">Key findings</h2>
                  <ol className="mt-3">
                    {report.keyPoints.map((k, i) => (
                      <li key={k} className="grid grid-cols-[3rem_1fr] items-baseline gap-4 border-b py-5 text-lg leading-relaxed md:grid-cols-[4rem_1fr]">
                        <span aria-hidden="true" className="font-serif text-3xl font-bold text-maroon">{String(i + 1).padStart(2, "0")}</span>
                        {k}
                      </li>
                    ))}
                  </ol>
                </section>
                <div className="mt-12 grid gap-5 font-sans text-[1.1875rem] leading-[1.75]">
                  <p className="border-l-4 border-ochre pl-5 text-2xl leading-relaxed">A budget is a promise, not a projection. When it is not kept, investors hesitate, resources are wasted and trust erodes.</p>
                  <p>Nepal’s problem is not a lack of systems on paper: its public finance reforms have built formal procedures that perform reasonably in assessments of their existence. The gap is in whether those systems work.</p>
                  <h2 className="mt-6 text-2xl font-bold md:text-3xl">Where budgets break</h2>
                  <p>Projects enter the budget without readiness or appraisal. Mid-year virements shift money away from capital. Procurement rewards the lowest bid and pays for it in delivery. Sub-national governments lack project managers, and audit findings carry no consequence.</p>
                </div>
              </>
            )}
            <section className="mt-14 rounded-2xl bg-paper p-6 md:p-8">
              <h2 className="text-xl font-bold">Cite this</h2>
              <p className="mt-3 mb-4 text-sm leading-relaxed">{citation}</p>
              <CopyButton text={citation} label="Copy citation" />
            </section>
          </div>
          <aside className="overflow-hidden rounded-2xl border border-t-4 border-t-maroon lg:sticky lg:top-24 lg:self-start">
            <div className="border-b p-5">
              <a href={`mailto:${SITE.email}?subject=${encodeURIComponent("PDF request: " + item.title)}`} className={cn(buttonVariants(), "h-11 w-full")}>
                <Download aria-hidden="true" /> Request the PDF
              </a>
              <p className="mt-3 text-center text-sm text-slate">The PDF is not yet online. We will send it to you.</p>
            </div>
            <dl className="border-b px-5 py-2 text-sm">
              {[["Type", item.type], ["Published", item.date], ["Length", report && `${report.pages} pages`], ["Language", item.lang]].map(([term, value]) => value && (
                <div key={term} className="flex justify-between gap-4 border-b py-3 last:border-b-0">
                  <dt className="text-slate">{term}</dt>
                  <dd className="text-right font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="border-b p-5">
              <h2 className="mb-2 font-sans text-xs font-semibold tracking-[0.12em] text-slate uppercase">Focus area</h2>
              <Link href={`/focus/${area.slug}`} className="font-semibold text-maroon hover:underline">{area.name}</Link>
              {report && <div className="mt-4 flex flex-wrap gap-2">{report.topics.map((t) => <Badge key={t} variant="outline">{t}</Badge>)}</div>}
            </div>
            <ShareBar title={item.title} className="rounded-none border-0" />
          </aside>
        </article>
      </Band>
      {project && (
        <Band tone="paper">
          <SectionHead title="Linked work" />
          <div className="max-w-sm"><ProjectCard item={project} /></div>
        </Band>
      )}
      <Newsletter />
    </>
  );
}
