import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/site/blocks";
import { Newsletter } from "@/components/site/newsletter";
import { EPISODES } from "@/content/site";

export const dynamicParams = false;
export const generateStaticParams = () => EPISODES.map((e) => ({ slug: e.slug }));

export async function generateMetadata({ params }: PageProps<"/podcast/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: EPISODES.find((e) => e.slug === slug)?.title };
}

export default async function Episode({ params }: PageProps<"/podcast/[slug]">) {
  const { slug } = await params;
  const episode = EPISODES.find((e) => e.slug === slug);
  if (!episode) notFound();
  return (
    <>
      <PageHero eyebrow={`How Nepal Decides · Episode ${episode.n}`} crumbs={[{ label: "Listen and watch", href: "/listen" }, { label: "Podcast", href: "/podcast" }, { label: `Episode ${episode.n}` }]} title={episode.title} />
      <Newsletter />
    </>
  );
}
