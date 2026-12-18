import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Play } from "lucide-react";
import { ArrowLink, Band, PageHero } from "@/components/site/blocks";
import { Newsletter } from "@/components/site/newsletter";
import { SHOW_SAMPLES, VIDEOS } from "@/content/site";

export const dynamicParams = false;
export const generateStaticParams = () => VIDEOS.map((v) => ({ slug: v.slug }));

export async function generateMetadata({ params }: PageProps<"/videos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: VIDEOS.find((v) => v.slug === slug)?.title, robots: { index: false } };
}

export default async function Video({ params }: PageProps<"/videos/[slug]">) {
  const { slug } = await params;
  const video = VIDEOS.find((v) => v.slug === slug);
  if (!video || !SHOW_SAMPLES) notFound();
  return (
    <>
      <PageHero eyebrow={`${video.series} · Sample`} crumbs={[{ label: "Listen and watch", href: "/listen" }, { label: "Videos", href: "/videos" }, { label: video.title }]} title={video.title} />
      <Band>
        <div className="grid aspect-video max-w-4xl place-items-center rounded-2xl bg-ink text-center text-white">
          <span>
            <span className="mx-auto grid size-16 place-items-center rounded-full bg-white text-maroon"><Play className="size-7 fill-current" aria-hidden="true" /></span>
            <span className="mt-4 block px-6">The YouTube player appears here and loads only when clicked.</span>
          </span>
        </div>
        <ArrowLink href="/videos" className="mt-8">All videos</ArrowLink>
      </Band>
      <Newsletter />
    </>
  );
}
