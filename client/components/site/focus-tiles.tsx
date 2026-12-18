import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Cpu, Globe2, GraduationCap, Landmark, Sprout, TrendingUp, type LucideIcon } from "lucide-react";
import { AREAS, PROJECTS, PUBS, inArea, projectsByDate } from "@/lib/content";
import { cn } from "@/lib/utils";

export const AREA_ICONS: Record<string, LucideIcon> = {
  investment: TrendingUp,
  technology: Cpu,
  institutions: Landmark,
  environment: Sprout,
  "human-development": GraduationCap,
  globalisation: Globe2,
};

export function FocusTiles({ cards = false }: { cards?: boolean }) {
  return (
    <ul className={cn("grid gap-6 sm:grid-cols-2 lg:grid-cols-3", !cards && "lg:gap-8")}>
      {AREAS.map((area, i) => {
        const Icon = AREA_ICONS[area.slug];
        const projects = PROJECTS.filter((p) => inArea(p, area.slug));
        const pubs = PUBS.filter((p) => inArea(p, area.slug)).length;
        if (cards) {
          return (
            <li key={area.slug} className="rounded-2xl border bg-card transition duration-300 hover:border-maroon/40 hover:shadow-xl hover:shadow-maroon/10 motion-safe:hover:-translate-y-1">
              <Link href={`/focus/${area.slug}`} className="group flex h-full gap-4 p-6">
                <Icon className="mt-1 size-6 shrink-0 text-maroon" aria-hidden="true" />
                <span>
                  <h3 className="text-xl leading-snug font-semibold group-hover:text-maroon"><span className="title-line">{area.name}</span></h3>
                  <p className="mt-2 text-slate">{area.line}</p>
                </span>
              </Link>
            </li>
          );
        }
        const cover = projectsByDate().find((p) => inArea(p, area.slug))?.image;
        return (
          <li key={area.slug} className="reveal relative overflow-hidden rounded-2xl border bg-white shadow-sm transition duration-300 after:absolute after:inset-x-0 after:top-0 after:z-10 after:h-1 after:origin-left after:scale-x-[0.2] after:bg-maroon after:transition-transform after:duration-300 hover:border-maroon/40 hover:shadow-xl hover:shadow-maroon/10 hover:after:scale-x-100 motion-safe:hover:-translate-y-1">
            <Link href={`/focus/${area.slug}`} className="group flex h-full flex-col outline-offset-4">
              {/* Cover: a photo from the area's latest project, or a maroon panel when it has none. */}
              <span className="relative block h-44 overflow-hidden bg-maroon">
                {cover ? (
                  <Image src={cover} alt="" fill sizes="(min-width: 1024px) 28rem, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                ) : (
                  <Icon className="absolute -right-4 -bottom-6 size-40 text-white/10" aria-hidden="true" />
                )}
                <span className="absolute inset-0 bg-gradient-to-t from-night/70 via-night/10 to-transparent" aria-hidden="true" />
                <span className="absolute top-4 right-5 font-serif text-3xl leading-none font-bold text-white/80" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              </span>
              <span className="relative flex flex-1 flex-col px-8 pt-12 pb-7">
                <span className="absolute -top-8 left-8 flex size-16 items-center justify-center rounded-xl bg-white text-maroon shadow-md ring-1 ring-maroon/10 transition-colors duration-300 group-hover:bg-maroon group-hover:text-white">
                  <Icon className="size-8" aria-hidden="true" />
                </span>
                <h3 className="font-serif text-xl leading-snug font-semibold group-hover:text-maroon">{area.name}</h3>
                <p className="mt-2 mb-6 text-slate">{area.line}</p>
                <span className="mt-auto flex items-center justify-between border-t border-ink/10 pt-5 text-sm font-semibold text-maroon">
                  <span className="text-xs font-medium text-slate">
                    {projects.length} {projects.length === 1 ? "project" : "projects"}{pubs > 0 && ` · ${pubs} ${pubs === 1 ? "publication" : "publications"}`}
                  </span>
                  <span className="flex size-8 items-center justify-center rounded-full bg-maroon/8 transition-colors duration-300 group-hover:bg-maroon group-hover:text-white">
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
