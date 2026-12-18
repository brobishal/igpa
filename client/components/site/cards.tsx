import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Person, Project, Publication } from "@/content/data";
import { getPerson, langOf, projectHref, publicationHref, shortArea } from "@/lib/content";
import { cn } from "@/lib/utils";

const TONES = {
  maroon: "bg-maroon text-white",
  deep: "bg-night text-white",
  paper: "bg-paper text-ink",
};

/** Covers are generated from the title, so staff never design one by hand (brief, section 8). */
export function Cover({
  type, title, tone = "maroon", className, children,
}: { type: string; title?: string; tone?: keyof typeof TONES; className?: string; children?: React.ReactNode }) {
  return (
    <div className={cn("relative flex aspect-video flex-col justify-between overflow-hidden p-5", TONES[tone], className)}>
      <span className="text-[0.6875rem] font-semibold tracking-[0.14em] uppercase opacity-85">{type}</span>
      {title && (
        <span lang={langOf(title)} aria-hidden="true" className="relative z-10 line-clamp-4 max-w-[85%] font-serif text-lg leading-snug font-semibold">
          {title}
        </span>
      )}
      <Image
        src="/brand/emblem-white.png"
        alt=""
        width={160}
        height={190}
        className={cn(
          "absolute -right-6 -bottom-8 w-32 opacity-15 transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-105",
          tone === "paper" && "brightness-0",
          tone === "paper" && "opacity-[0.07]",
        )}
      />
      {children}
    </div>
  );
}

const CARD = "group relative flex flex-col focus-within:outline-2 focus-within:outline-maroon";

const CARD_HOVER = "overflow-hidden rounded-2xl border bg-card transition duration-300 hover:border-maroon/40 hover:shadow-xl hover:shadow-maroon/10 motion-safe:hover:-translate-y-1.5 [&>div:nth-child(2)]:border-b-0 [&>div:nth-child(2)]:px-5";

function CardBody({ label, title, href, meta }: { label: React.ReactNode; title: string; href: string; meta: string }) {
  return (
    <div className="flex flex-1 flex-col gap-2.5 border-b py-4">
      <span className="text-xs font-semibold tracking-[0.08em] text-maroon uppercase">{label}</span>
      <h3 lang={langOf(title)} className="text-lg leading-snug font-semibold">
        <Link href={href} className="title-line group-hover:text-maroon after:absolute after:inset-0">{title}</Link>
      </h3>
      <div className="mt-auto flex items-end justify-between gap-3 pt-2 text-sm text-slate">
        <span>{meta}</span>
        <ArrowUpRight className="size-5 shrink-0 text-maroon transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
      </div>
    </div>
  );
}

export function PublicationCard({ item }: { item: Publication }) {
  const authors = item.authors.map((a) => getPerson(a)?.name).filter(Boolean).join(", ");
  return (
    <article className="group relative flex flex-col gap-5 focus-within:outline-2 focus-within:outline-maroon">
      <div className="relative aspect-[3/2] overflow-hidden bg-paper">
        {item.image ? (
          <Image quality={90} src={item.image} alt="" fill sizes="(min-width: 1024px) 600px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105" />
        ) : (
          <Cover type={item.type} title={item.title} tone={item.type === "Commentary" ? "paper" : "maroon"} className="absolute inset-0 aspect-auto transition-transform duration-700 ease-out motion-safe:group-hover:scale-105" />
        )}
        {item.image && <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night/40 via-transparent to-night/15" />}
        <span className="absolute top-5 left-5 bg-white px-4 py-1.5 text-xs font-semibold text-maroon">{item.type}</span>
        <span className="absolute top-5 right-5 bg-night/70 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">{item.year}</span>
        <span aria-hidden="true" className="absolute right-5 bottom-5 grid size-14 place-items-center bg-white text-maroon transition-all duration-300 group-hover:bg-maroon group-hover:text-white motion-safe:group-hover:-translate-y-1">
          <ArrowUpRight className="size-6 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
      <div className="px-1">
        <h3 lang={langOf(item.title)} className="text-xl leading-snug font-semibold text-balance lg:text-2xl">
          <Link href={publicationHref(item)} className="title-line after:absolute after:inset-0 group-hover:text-maroon">{item.title}</Link>
        </h3>
        <p className="mt-2 text-slate">{[authors, shortArea(item.area)].filter(Boolean).join(" · ")}</p>
      </div>
    </article>
  );
}

export function ProjectCard({ item, featured = false }: { item: Project; featured?: boolean }) {
  return (
    <article className={cn("group relative flex flex-col gap-5 focus-within:outline-2 focus-within:outline-maroon", featured && "sm:col-span-2")}>
      <div className={cn("relative aspect-[3/2] overflow-hidden bg-paper", featured && "sm:aspect-[21/9]")}>
        <Image quality={90} src={item.image} alt="" fill sizes={featured ? "(min-width: 1024px) 1200px, 100vw" : "(min-width: 1024px) 600px, (min-width: 640px) 50vw, 100vw"} className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night/40 via-transparent to-night/15" />
        <span className="absolute top-5 left-5 bg-white px-4 py-1.5 text-xs font-semibold text-maroon">Project</span>
        <span className="absolute top-5 right-5 bg-night/70 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">{item.period}</span>
        <span aria-hidden="true" className="absolute right-5 bottom-5 grid size-14 place-items-center bg-white text-maroon transition-all duration-300 group-hover:bg-maroon group-hover:text-white motion-safe:group-hover:-translate-y-1">
          <ArrowUpRight className="size-6 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
      <div className="px-1">
        <h3 lang={langOf(item.title)} className={cn("leading-snug font-semibold", "text-balance", featured ? "text-2xl lg:text-3xl" : "text-xl lg:text-2xl")}>
          <Link href={projectHref(item)} className="title-line after:absolute after:inset-0 group-hover:text-maroon">{item.title}</Link>
        </h3>
        <p className="mt-2 text-slate">{item.client} · {shortArea(item.area)}</p>
      </div>
    </article>
  );
}

export function MediaCard({
  type, title, href, meta, tone = "maroon",
}: { type: string; title: string; href: string; meta: string; tone?: "maroon" | "deep" }) {
  return (
    <article className={CARD}>
      <Cover type={type} tone={tone} className="aspect-[2/1]">
        <span className="absolute right-4 bottom-4 z-10 grid size-12 place-items-center rounded-full bg-white text-maroon transition-transform group-hover:scale-110">
          <Play className="ml-0.5 size-5 fill-current" aria-hidden="true" />
        </span>
      </Cover>
      <CardBody label={<Badge className="bg-maroon text-white">Recording</Badge>} title={title} href={href} meta={meta} />
    </article>
  );
}

export function Avatar({ person, className, sizes = "260px", eager }: { person: Person; className?: string; sizes?: string; eager?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn("relative grid aspect-[4/5] place-items-center overflow-hidden bg-paper font-serif text-4xl font-semibold text-maroon", className)}
    >
      {/* Demo portrait until a real photo is added to the person's `photo` field. */}
      <Image src={person.photo ?? "/people/demo-portrait.svg"} alt="" fill sizes={sizes} loading={eager ? "eager" : "lazy"} unoptimized={!person.photo} className="object-cover" />
    </span>
  );
}

export function PersonCard({ person, role = person.role }: { person: Person; role?: string }) {
  return (
    <Link href={`/team/${person.slug}`} className="group block">
      <div className="transition-all duration-300 ease-out group-hover:shadow-portrait motion-safe:group-hover:-translate-y-1 motion-safe:group-focus-visible:-translate-y-1">
        <Avatar person={person} className="transition-colors duration-300 group-hover:bg-maroon group-hover:text-white" />
      </div>
      <span className="mt-3 block font-semibold group-hover:text-maroon"><span className="title-line">{person.name}</span></span>
      <span className="flex items-center justify-between gap-2 text-sm text-slate">
        <span>{role}</span>
        <ArrowUpRight className="size-4 shrink-0 text-maroon opacity-0 transition-all duration-300 motion-safe:-translate-x-1 group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:group-hover:translate-x-0 motion-safe:group-focus-visible:translate-x-0" aria-hidden="true" />
      </span>
    </Link>
  );
}
