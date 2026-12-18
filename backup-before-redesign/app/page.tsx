import Image from "next/image";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { ArrowLink, Band, Eyebrow, SectionHead } from "@/components/site/blocks";
import { MediaCard, PersonCard, ProjectCard, PublicationCard } from "@/components/site/cards";
import { Flagship } from "@/components/site/flagship";
import { FocusTiles } from "@/components/site/focus-tiles";
import { Hero } from "@/components/site/hero";
import { Newsletter } from "@/components/site/newsletter";
import { EPISODES, EVENTS, PARTNERS, SHOW_SAMPLES, VIDEOS } from "@/content/site";
import { getPerson, getPublication, PEOPLE, PROJECTS, PUBS } from "@/lib/content";

const STATS = [
  ["7", "major assignments since 2022"],
  ["4", "provincial governments engaged"],
  ["425+", "enterprises surveyed on three corridors"],
  [String(PEOPLE.length), "board members, staff and advisers"],
];

export default function Home() {
  const featured = getPublication("beyond-formulation")!;
  const latest = [PROJECTS[0], PROJECTS[1], PROJECTS[2], PUBS[1], PROJECTS[3], PUBS[2]];
  const experts = ["manoj-paudel", "mahashram-sharma", "rewat-karki", "vijay-kant-karna", "purushottam-ojha", "anuja-upadhyay"];
  const event = EVENTS[0];

  return (
    <>
      <Hero featured={{ href: `/publications/${featured.slug}`, title: featured.title }} />

      <div className="wrap pt-12 md:pt-16">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-rule lg:grid-cols-4">
          {STATS.map(([n, label]) => (
            <div key={label} className="flex flex-col-reverse justify-end bg-white p-6 md:p-8">
              <dt className="mt-2 text-sm text-slate">{label}</dt>
              <dd className="font-serif text-4xl font-bold text-maroon md:text-5xl">{n}</dd>
            </div>
          ))}
        </dl>
      </div>

      <Band>
        <SectionHead eyebrow="Latest" title="New from the Institute" text="Newest research, commentary and assignments." href="/publications" linkText="All publications" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((item) => ("client" in item ? <ProjectCard key={item.slug} item={item} /> : <PublicationCard key={item.slug} item={item} />))}
        </div>
      </Band>

      <Band tone="paper">
        <SectionHead eyebrow="Focus areas" title="Where we research, convene and advise" text="Six areas, one question: how government decides and delivers." />
        <FocusTiles />
      </Band>

      <Flagship />

      <Band>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <Eyebrow>Where we work</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">Federal, provincial and local</h2>
            <p className="mt-4 text-lg text-slate">
              Federal ministries and National Pride Projects; the provincial governments of Koshi, Madhesh, Lumbini and Karnali;
              fieldwork from Sindhupalchowk to Nepalgunj; and three highway corridors.
            </p>
            <ArrowLink href="/our-work/where-we-work" className="mt-6">Explore projects by province</ArrowLink>
          </div>
          <Image src="/maps/map-nepal.png" alt="Map of Nepal. Koshi, Madhesh, Lumbini and Karnali are shaded; dots mark fieldwork sites; lines trace three highway corridors." width={1200} height={700} sizes="(min-width: 1024px) 640px, 100vw" className="reveal h-auto w-full" />
        </div>
      </Band>

      {SHOW_SAMPLES && (
        <Band tone="paper">
          <SectionHead eyebrow="Listen and watch" title="Conversations on how Nepal decides" text="With the people who make and apply policy." href="/listen" linkText="All episodes and videos" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <MediaCard type={`Podcast · Episode ${EPISODES[0].n}`} title={EPISODES[0].title} href={`/podcast/${EPISODES[0].slug}`} meta="How Nepal Decides · 35 min" />
            {[VIDEOS[0], VIDEOS[2]].map((v) => (
              <MediaCard key={v.slug} tone="deep" type="Video" title={v.title} href={`/videos/${v.slug}`} meta={v.series} />
            ))}
          </div>
        </Band>
      )}

      <Band>
        <SectionHead eyebrow="Our people" title="Researchers, practitioners and former senior officials" href="/people" linkText="Meet the team" />
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
          {experts.map((slug) => <PersonCard key={slug} person={getPerson(slug)!} />)}
        </div>
      </Band>

      <Band tone="paper">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <Eyebrow>Events</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold">One table, the same terms for all</h2>
            <p className="mt-4 text-slate">Dialogues and roundtables that bring officials, legislators, business and civil society together.</p>
            <Link href={`/events/${event.slug}`} className="group mt-7 flex gap-5 rounded-2xl border bg-white p-5 transition hover:border-maroon/40 hover:shadow-lg">
              <span className="grid w-20 shrink-0 place-items-center rounded-xl bg-maroon py-3 text-white">
                <CalendarDays className="size-5" aria-hidden="true" />
                <span className="mt-1 font-serif text-lg font-bold">{event.year}</span>
              </span>
              <span>
                <span className="block text-xs font-semibold tracking-wider text-maroon uppercase">{event.type}</span>
                <span className="mt-1 block font-serif font-semibold group-hover:text-maroon">{event.title}</span>
              </span>
            </Link>
          </div>
          <div>
            <Eyebrow>Who we work with</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold">Clients and partners since 2022</h2>
            <ul className="mt-7 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-rule sm:grid-cols-3">
              {PARTNERS.map(([name]) => (
                <li key={name} className="grid min-h-24 place-items-center bg-white p-4 text-center text-sm font-semibold text-slate">{name}</li>
              ))}
            </ul>
            <ArrowLink href="/about/partners" className="mt-5">What we did with each</ArrowLink>
          </div>
        </div>
      </Band>

      <Newsletter />
    </>
  );
}
