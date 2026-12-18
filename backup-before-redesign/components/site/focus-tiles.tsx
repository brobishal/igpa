import Link from "next/link";
import { ArrowRight, Cpu, Globe2, GraduationCap, Landmark, Sprout, TrendingUp, type LucideIcon } from "lucide-react";
import { AREAS } from "@/lib/content";

export const AREA_ICONS: Record<string, LucideIcon> = {
  investment: TrendingUp,
  technology: Cpu,
  institutions: Landmark,
  environment: Sprout,
  "human-development": GraduationCap,
  globalisation: Globe2,
};

export function FocusTiles() {
  return (
    <ul className="grid gap-px overflow-hidden rounded-2xl border bg-rule sm:grid-cols-2 lg:grid-cols-3">
      {AREAS.map((area, i) => {
        const Icon = AREA_ICONS[area.slug];
        return (
          <li key={area.slug} className="reveal bg-white">
            <Link
              href={`/focus/${area.slug}`}
              className="group flex h-full flex-col gap-4 bg-white p-7 transition-colors duration-300 hover:bg-maroon hover:text-white focus-visible:-outline-offset-4"
            >
              <span className="flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-xl bg-paper text-maroon transition-colors group-hover:bg-white/15 group-hover:text-white">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <span className="font-serif text-sm text-slate group-hover:text-blush">0{i + 1}</span>
              </span>
              <h3 className="text-xl leading-snug font-semibold">{area.name}</h3>
              <p className="text-slate group-hover:text-blush">{area.line}</p>
              <span className="mt-auto flex items-center gap-2 pt-2 text-sm font-semibold text-maroon group-hover:text-white">
                Explore <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
