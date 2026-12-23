import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Handshake, Scale, Users } from "lucide-react";
import { ArrowLink, Band, SectionHead } from "@/components/site/blocks";
import { FocusTiles } from "@/components/site/focus-tiles";
import { Newsletter } from "@/components/site/newsletter";
import { GALLERY, PARTNERS, SITE } from "@/content/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Who we are", description: "A Nepali not-for-profit policy institute." };

const WORK = [
  ["/work/17-interview.jpg", "Two researchers in discussion with a man at his desk", "Research", "Surveys, expenditure tracking, political economy analysis, key informant interviews and legal review."],
  ["/work/16-committee-hall.jpg", "A meeting in a committee hall", "Non-partisan dialogue", "Briefings and structured dialogue with those who make and apply policy, on the same terms to all parties."],
  ["/work/18-government-visit.jpg", "Five men standing together behind a desk in a government office", "Support to government", "Strategies, guidelines, procedures and draft regulation for federal, provincial and local institutions."],
] as const;

const CRUMBS = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
    { "@type": "ListItem", position: 2, name: "About" },
  ],
};

const LINKS = [
  [Compass, "/about/how-we-work", "How we work", "Evidence, dialogue and practical help."],
  [Scale, "/about/governance", "Governance and compliance", "Registration, audit, tax clearance and policies."],
  [Users, "/team/board-of-directors", "Our people", "Board, researchers and advisers."],
  [Handshake, "/about/opportunities", "Work with us", "Researchers, interns and consultants."],
] as const;

const LIFT = "rounded-2xl border bg-card transition duration-300 hover:border-maroon/40 hover:shadow-xl hover:shadow-maroon/10 motion-safe:hover:-translate-y-1";

export default function About() {
  return (
    <>
      {/* Opening: the headline on the left, who we are lower right. */}
      <header className="bg-paper">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(CRUMBS) }} />
        <div className="wrap pt-10 pb-16 md:pt-16 md:pb-24">
          <p className="text-sm font-semibold tracking-[0.14em] text-maroon uppercase lg:text-right">About us</p>
          <h1 className="mt-6 max-w-3xl text-4xl leading-[1.1] font-bold md:text-6xl">We work on how government <span className="block text-maroon">decides and delivers.</span></h1>
          <p className="mt-10 max-w-sm border-l-2 border-ochre pl-5 text-lg leading-relaxed text-slate md:mt-16 lg:ml-auto">The Institute for Government and Public Affairs is a Nepali not-for-profit policy institute.</p>
        </div>
      </header>

      <section className="overflow-hidden bg-paper pb-20 md:pb-28">
        <div className="wrap">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-2xl leading-snug font-normal md:text-4xl">We work on the laws, institutions, money and people that turn policy into results.</h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate">Our work combines research, non-partisan dialogue and practical support to government.</p>
          </div>
        </div>
        {/* Two photos set at different heights, running to the edges of the screen. */}
        <div className="mt-16 grid items-start gap-10 md:grid-cols-[1.1fr_1fr_1.1fr]">
          <Image quality={90} src="/work/20-pickle-labelling.jpg" alt="A woman in a hair cover and mask labelling jars of lemon pickle" width={2048} height={1364} sizes="(min-width: 768px) 35vw, 100vw" className="aspect-[3/2] w-full object-cover" />
          <div className="self-center px-5 md:pt-24">
            <p className="mx-auto max-w-xs leading-relaxed text-slate">Dialogues and roundtables that bring officials, legislators, business and civil society together.</p>
            <div className="mx-auto mt-6 max-w-xs"><ArrowLink href="/our-work">See our work</ArrowLink></div>
          </div>
          <Image quality={90} src="/work/12-office-visit.jpg" alt="Four men standing together in a government office" width={1920} height={1080} sizes="(min-width: 768px) 35vw, 100vw" className="aspect-video w-full object-cover md:mt-48" />
        </div>
        <div className="wrap mt-20 md:mt-28">
          <p className="ml-auto max-w-2xl font-serif text-2xl leading-snug md:text-4xl">Eight major assignments since 2022, with federal ministries, four provincial governments and development partners.</p>
        </div>
      </section>

      {/* What we do: photo and words change sides on each row. */}
      <Band className="overflow-hidden">
        <SectionHead title="What we do" href="/about/how-we-work" linkText="How we work" />
        <div className="grid gap-14 md:gap-24">
          {WORK.map(([image, alt, title, text], i) => (
            <div key={title} className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
              <Image quality={90} src={image} alt={alt} width={1920} height={1080} sizes="(min-width: 768px) 600px, 100vw" className={cn("aspect-video w-full object-cover", i % 2 === 1 && "md:order-2")} />
              <div>
                <h3 className="text-3xl leading-tight font-bold md:text-4xl">{title}</h3>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-slate">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </Band>

      <Band tone="paper"><SectionHead title="Our focus areas" /><FocusTiles cards /></Band>

      <Band>
        <SectionHead title="Who we have worked with" href="/about/partners" linkText="All partners" />
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-5">
          {PARTNERS.map(([name, relation, , logo]) => (
            <li key={name} className="flex flex-col items-center gap-2 rounded-2xl border bg-card p-4 text-center">
              <div className="grid w-full flex-1 place-items-center">
                {logo ? <Image src={logo} alt={name} width={400} height={200} sizes="220px" className="h-auto w-full" /> : <span className="font-serif text-lg leading-snug font-semibold">{name}</span>}
              </div>
              <span className="text-sm text-slate">{relation}</span>
            </li>
          ))}
        </ul>
      </Band>

      <Band tone="paper">
        <SectionHead title="Our work in pictures" text="Fieldwork and dialogue." />
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {GALLERY.map(([file, alt]) => (
            <li key={file}>
              <Image quality={90} src={`/work/${file}.jpg`} alt={alt} width={1600} height={900} sizes="(min-width: 1024px) 300px, (min-width: 768px) 33vw, 50vw" className="aspect-video w-full rounded-lg object-cover" />
            </li>
          ))}
        </ul>
      </Band>

      <Band>
        <SectionHead title="More about us" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {LINKS.map(([Icon, href, title, text]) => (
            <Link key={href} href={href} className={`group flex flex-col p-6 ${LIFT}`}>
              <span className="grid size-12 place-items-center rounded-full bg-blush text-maroon transition-colors duration-300 group-hover:bg-maroon group-hover:text-white"><Icon className="size-6" aria-hidden="true" /></span>
              <h3 className="mt-4 text-xl font-semibold group-hover:text-maroon">{title}</h3>
              <p className="mt-2 text-sm text-slate">{text}</p>
              <ArrowRight className="mt-auto box-content size-5 pt-4 text-maroon transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </Band>
      <section className="bg-night py-20 text-center text-white md:py-28">
        <div className="wrap">
          <h2 className="text-4xl font-bold md:text-6xl">Let’s work together.</h2>
          <p className="mt-5 text-lg text-blush">Tell us what you are working on.</p>
          <ArrowLink href="/contact" className="mt-8 text-white">Contact us</ArrowLink>
        </div>
      </section>
      <Newsletter />
    </>
  );
}
