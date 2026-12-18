import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Person, Project, Publication } from "@/content/data";
import { getPerson, langOf, projectHref, publicationHref, shortArea } from "@/lib/content";
import { cn } from "@/lib/utils";

const TONES = {
  maroon: "bg-linear-to-br from-maroon to-deep text-white",
  deep: "bg-linear-to-br from-deep to-night text-white",
  paper: "bg-linear-to-br from-paper to-[#e9e2d8] text-ink",
};

/** Covers are generated from the title, so staff never design one by hand (brief, section 8). */
export function Cover({
  type, title, tone = "maroon", className, children,
}: { type: string; title: string; tone?: keyof typeof TONES; className?: string; children?: React.ReactNode }) {
  return (
    <div className={cn("relative flex aspect-video flex-col justify-between overflow-hidden p-5", TONES[tone], className)}>
      <span className="text-[0.6875rem] font-semibold tracking-[0.14em] uppercase opacity-85">{type}</span>
      <span lang={langOf(title)} aria-hidden="true" className="relative z-10 line-clamp-4 max-w-[85%] font-serif text-lg leading-snug font-semibold">
        {title}
      </span>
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

const CARD =
  "group reveal relative flex flex-col overflow-hidden rounded-2xl border bg-card transition duration-300 hover:-translate-y-1 hover:border-maroon/40 hover:shadow-[0_18px_40px_-18px_rgba(92,16,19,0.35)] focus-within:border-maroon";

function CardBody({ label, title, href, meta }: { label: React.ReactNode; title: string; href: string; meta: string }) {
  return (
    <div className="flex flex-1 flex-col gap-3 p-5">
      <span className="text-xs font-semibold tracking-[0.08em] text-maroon uppercase">{label}</span>
      <h3 lang={langOf(title)} className="text-lg leading-snug font-semibold">
        <Link href={href} className="after:absolute after:inset-0">{title}</Link>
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
    <article className={CARD}>
      <Cover type={item.type} title={item.title} tone={item.type === "Commentary" ? "paper" : "maroon"} />
      <CardBody label={item.type} title={item.title} href={publicationHref(item)} meta={[item.date, authors, shortArea(item.area)].filter(Boolean).join(" · ")} />
    </article>
  );
}

export function ProjectCard({ item }: { item: Project }) {
  return (
    <article className={CARD}>
      <Cover type="Project" title={item.title} tone="deep" />
      <CardBody label={`Project · ${item.period}`} title={item.title} href={projectHref(item)} meta={item.client} />
    </article>
  );
}

export function MediaCard({
  type, title, href, meta, tone = "maroon",
}: { type: string; title: string; href: string; meta: string; tone?: "maroon" | "deep" }) {
  return (
    <article className={CARD}>
      <Cover type={type} title={title} tone={tone}>
        <span className="absolute right-4 bottom-4 z-10 grid size-12 place-items-center rounded-full bg-white text-maroon transition-transform group-hover:scale-110">
          <Play className="ml-0.5 size-5 fill-current" aria-hidden="true" />
        </span>
      </Cover>
      <CardBody label={<Badge className="bg-ochre text-ink">Sample</Badge>} title={title} href={href} meta={meta} />
    </article>
  );
}

export function Avatar({ person, className }: { person: Person; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("relative grid aspect-[4/5] place-items-center overflow-hidden rounded-2xl bg-linear-to-b from-paper to-[#e4dacd] font-serif text-4xl font-semibold text-maroon", className)}
    >
      {person.photo ? <Image src={person.photo} alt="" fill sizes="260px" className="object-cover" /> : person.ini}
    </span>
  );
}

export function PersonCard({ person, role = person.role }: { person: Person; role?: string }) {
  return (
    <Link href={`/people/${person.slug}`} className="group reveal block">
      <Avatar person={person} className="transition duration-300 group-hover:-translate-y-1 group-hover:from-maroon group-hover:to-deep group-hover:text-white" />
      <span className="mt-3 block font-semibold group-hover:text-maroon">{person.name}</span>
      <span className="block text-sm text-slate">{role}</span>
    </Link>
  );
}
