import type { Metadata } from "next";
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
  "beyond-formulation": {
    pages: 24,
    keyPoints: [
      "Capital budget execution fell to 61% of the original budget in FY 2022/23.",
      "More than 30% of capital spending lands in the final month of the fiscal year (Asar), a sign of weak planning discipline.",
      "Seven National Pride Projects had missed their completion deadlines as of FY 2080.",
      "Among seven peers assessed under PEFA, Nepal ranks lowest on aggregate expenditure outturn.",
      "Budgets break at five stages: project selection, fund release, procurement, execution capacity and accountability.",
    ],
    topics: ["Public finance", "Budget credibility", "National Pride Projects", "Procurement"],
    project: "national-pride-procurement",
  },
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
            <Link key={a.slug} href={`/people/${a.slug}`} className="flex items-center gap-3 font-semibold hover:text-maroon">
              <Avatar person={a} className="aspect-square w-11 rounded-full text-sm" />{a.name}
            </Link>
          ))}
          <span className="text-slate">{item.date}{report && ` · ${report.pages} pages`}</span>
        </div>
      </PageHero>

      <Band>
        <article className="grid justify-between gap-14 lg:grid-cols-[minmax(0,42rem)_20rem]">
          <div>
            {report && (
              <>
                <section className="rounded-r-2xl border-l-4 border-maroon bg-paper p-6 md:p-8">
                  <h2 className="font-sans text-xs font-semibold tracking-[0.14em] text-maroon uppercase">Key points</h2>
                  <ol className="mt-4 grid list-decimal gap-3 pl-5 marker:font-semibold marker:text-maroon">
                    {report.keyPoints.map((k) => <li key={k}>{k}</li>)}
                  </ol>
                </section>
                <div className="mt-10 grid gap-5 font-serif text-[1.1875rem] leading-[1.7]">
                  <p>A budget is a promise, not a projection. When it is not kept, investors hesitate, resources are wasted and trust erodes. Nepal’s problem is not a lack of systems on paper: its public finance reforms have built formal procedures that perform reasonably in assessments of their existence. The gap is in whether those systems work.</p>
                  <h2 className="mt-4 text-2xl font-bold">Where budgets break</h2>
                  <p>Projects enter the budget without readiness or appraisal. Mid-year virements shift money away from capital. Procurement rewards the lowest bid and pays for it in delivery. Sub-national governments lack project managers, and audit findings carry no consequence.</p>
                </div>
              </>
            )}
            <section className="mt-12">
              <h2 className="text-2xl font-bold">Cite this</h2>
              <p className="mt-4 mb-3 rounded-xl bg-paper p-4 text-sm">{citation}</p>
              <CopyButton text={citation} label="Copy citation" />
            </section>
          </div>
          <aside className="grid content-start gap-5 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl bg-deep p-5 text-white">
              <h2 className="font-sans text-xs font-semibold tracking-[0.12em] text-ochre uppercase">Download</h2>
              <p className="mt-2 text-sm text-blush">The PDF is not yet online. We will send it to you.</p>
              <a href={`mailto:${SITE.email}?subject=${encodeURIComponent("PDF request: " + item.title)}`} className={cn(buttonVariants(), "mt-4 h-10 w-full bg-white text-deep hover:bg-blush")}>
                <Download aria-hidden="true" /> Request the PDF
              </a>
            </div>
            <div className="rounded-2xl border p-5">
              <h2 className="mb-2 font-sans text-xs font-semibold tracking-[0.12em] text-slate uppercase">Focus area</h2>
              <Link href={`/focus/${area.slug}`} className="font-semibold text-maroon hover:underline">{area.name}</Link>
              {report && <div className="mt-4 flex flex-wrap gap-2">{report.topics.map((t) => <Badge key={t} variant="outline">{t}</Badge>)}</div>}
            </div>
            <ShareBar title={item.title} />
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
