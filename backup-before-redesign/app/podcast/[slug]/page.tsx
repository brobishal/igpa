import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Play } from "lucide-react";
import { Band, PageHero } from "@/components/site/blocks";
import { Newsletter } from "@/components/site/newsletter";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { EPISODES, SHOW_SAMPLES } from "@/content/site";

export const dynamicParams = false;
export const generateStaticParams = () => EPISODES.map((e) => ({ slug: e.slug }));

export async function generateMetadata({ params }: PageProps<"/podcast/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: EPISODES.find((e) => e.slug === slug)?.title, robots: { index: false } };
}

const CHAPTERS = [["00:00", "Introduction"], ["03:40", "How projects get on the list"], ["14:05", "Procurement and cost overruns"], ["26:30", "What would change it"]];

export default async function Episode({ params }: PageProps<"/podcast/[slug]">) {
  const { slug } = await params;
  const episode = EPISODES.find((e) => e.slug === slug);
  if (!episode || !SHOW_SAMPLES) notFound();
  return (
    <>
      <PageHero eyebrow={`How Nepal Decides · Episode ${episode.n} · Sample`} crumbs={[{ label: "Listen and watch", href: "/listen" }, { label: "Podcast", href: "/podcast" }, { label: `Episode ${episode.n}` }]} title={episode.title} lead="A sample episode page: the layout every episode will use." />
      <Band>
        <div className="max-w-2xl">
          <div className="flex items-center gap-4 rounded-2xl bg-ink p-5 text-white">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-maroon"><Play className="size-5 fill-current" aria-hidden="true" /></span>
            <p className="text-sm">The audio player from the podcast host appears here and loads only when clicked.</p>
          </div>
          <h2 className="mt-10 mb-4 text-2xl font-bold">Chapters</h2>
          <ol className="divide-y border-y">
            {CHAPTERS.map(([time, title]) => (
              <li key={time} className="flex gap-5 py-3"><span className="w-14 text-maroon tabular-nums">{time}</span>{title}</li>
            ))}
          </ol>
          <Accordion className="mt-6">
            <AccordionItem value="transcript">
              <AccordionTrigger>Transcript</AccordionTrigger>
              <AccordionContent>The full transcript appears here, generated and checked by the Institute.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </Band>
      <Newsletter />
    </>
  );
}
