import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLink, Band, PageHero } from "@/components/site/blocks";
import { Newsletter } from "@/components/site/newsletter";
import { VIDEOS } from "@/content/site";

export const dynamicParams = false;
export const generateStaticParams = () => VIDEOS.map((v) => ({ slug: v.slug }));

export async function generateMetadata({ params }: PageProps<"/videos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: VIDEOS.find((v) => v.slug === slug)?.title };
}

export default async function Video({ params }: PageProps<"/videos/[slug]">) {
  const { slug } = await params;
  const video = VIDEOS.find((v) => v.slug === slug);
  if (!video) notFound();
  return (
    <>
      <PageHero eyebrow={`${video.series}`} crumbs={[{ label: "Listen and watch", href: "/listen" }, { label: "Videos", href: "/videos" }, { label: video.title }]} title={video.title} />
      <Band>
        <ArrowLink href="/videos" className="mt-8">All videos</ArrowLink>
      </Band>
      <Newsletter />
    </>
  );
}
