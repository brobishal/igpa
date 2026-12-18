import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLink, Band, PageHero, SectionHead } from "@/components/site/blocks";
import { PublicationCard } from "@/components/site/cards";
import { Newsletter } from "@/components/site/newsletter";
import { ShareBar } from "@/components/site/share";
import { getArea, getPublication, isCommentary, langOf, PUBS } from "@/lib/content";

export const dynamicParams = false;
export const generateStaticParams = () => PUBS.filter(isCommentary).map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: PageProps<"/commentary/[slug]">): Promise<Metadata> {
  return { title: getPublication((await params).slug)?.title };
}

export default async function CommentaryItem({ params }: PageProps<"/commentary/[slug]">) {
  const item = getPublication((await params).slug);
  if (!item || !isCommentary(item)) notFound();
  const area = getArea(item.area)!;
  return (
    <>
      <PageHero eyebrow="Commentary" crumbs={[{ label: "Publications", href: "/publications" }, { label: "Commentary", href: "/commentary" }, { label: item.title }]} title={item.title} titleLang={langOf(item.title)}>
        <p className="mt-6 text-slate">{item.date} · {item.lang}</p>
      </PageHero>
      <Band>
        <div className="grid justify-between gap-14 lg:grid-cols-[minmax(0,42rem)_20rem]">
          <div>
            <p className="rounded-2xl bg-paper p-6">This piece was first published on our previous website. Its full text will appear here once it has been moved across with its author and original outlet.</p>
            <ArrowLink href="/commentary" className="mt-6">More commentary</ArrowLink>
          </div>
          <aside className="grid content-start gap-5">
            <div className="rounded-2xl border p-5">
              <h2 className="mb-2 font-sans text-xs font-semibold tracking-[0.12em] text-slate uppercase">Focus area</h2>
              <Link href={`/focus/${area.slug}`} className="font-semibold text-maroon hover:underline">{area.name}</Link>
            </div>
            <ShareBar title={item.title} />
          </aside>
        </div>
      </Band>
      <Band tone="paper">
        <SectionHead title="Related" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{PUBS.filter((p) => p.slug !== item.slug && p.area === item.area).slice(0, 3).map((p) => <PublicationCard key={p.slug} item={p} />)}</div>
      </Band>
      <Newsletter />
    </>
  );
}
