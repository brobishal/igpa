"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, ArrowUpRight, ChevronDown, Search, X } from "lucide-react";
import {
  DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import type { Publication } from "@/content/data";
import { AREAS, getPerson, inArea, langOf, publicationHref, PUBS, shortArea } from "@/lib/content";
import { cn } from "@/lib/utils";

const TYPES = [...new Set(PUBS.map((p) => p.type))];
const GROUPS = [
  { key: "area", title: "Focus area", options: AREAS.map((a) => [a.slug, a.name]) },
  { key: "author", title: "Author", options: [...new Set(PUBS.flatMap((p) => p.authors))].map((a) => [a, getPerson(a)!.name]) },
  { key: "lang", title: "Language", options: [["English", "English"], ["Nepali", "नेपाली"]] },
  { key: "year", title: "Year", options: [...new Set(PUBS.map((p) => String(p.year)))].sort().reverse().map((y) => [y, y]) },
];

const PILL = "inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors";

const meta = (p: Publication) =>
  [p.date, p.authors.map((a) => getPerson(a)!.name).join(", "), shortArea(p.area)].filter(Boolean).join(" · ");

/** The newest item gets the most space while nothing is filtered. */
function Featured({ item }: { item: Publication }) {
  return (
    <Link href={publicationHref(item)} className={cn("group mb-8 grid overflow-hidden rounded-2xl border bg-paper transition-shadow hover:shadow-xl hover:shadow-maroon/10", item.image && "lg:grid-cols-2")}>
      {item.image && (
        <span className="relative block aspect-video overflow-hidden lg:aspect-auto lg:min-h-80">
          <Image quality={90} src={item.image} alt="" fill loading="eager" sizes="(min-width: 1024px) 608px, 100vw" className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105" />
        </span>
      )}
      <span className="flex flex-col items-start justify-center p-6 md:p-10">
        <span className="bg-maroon px-2.5 py-1 text-xs font-semibold tracking-[0.1em] text-white uppercase">Latest · {item.type}</span>
        <span lang={langOf(item.title)} className="mt-4 block font-serif text-2xl leading-snug font-bold group-hover:text-maroon md:text-3xl">{item.title}</span>
        {item.summary && <span className="mt-3 block text-slate">{item.summary}</span>}
        <span className="mt-4 block text-sm text-slate">{meta(item)}</span>
        <span className="mt-6 inline-flex items-center gap-2 font-semibold text-maroon">
          Read {item.type.toLowerCase()} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </span>
    </Link>
  );
}

function Item({ item }: { item: Publication }) {
  return (
    <Link href={publicationHref(item)} className="group grid gap-x-8 gap-y-2 border-b px-2 py-7 transition-colors hover:bg-paper sm:grid-cols-[9rem_1fr_auto] md:px-4">
      <span className="text-sm text-slate sm:pt-1">{item.date}</span>
      <span>
        <span className="text-xs font-semibold tracking-[0.08em] text-maroon uppercase">{item.type}</span>
        {item.lang === "Nepali" && <span lang="ne" className="ml-3 text-xs text-slate">नेपाली</span>}
        <span lang={langOf(item.title)} className="mt-1.5 block font-serif text-xl leading-snug font-semibold group-hover:text-maroon md:text-2xl">{item.title}</span>
        {item.summary && <span className="mt-2 line-clamp-2 text-slate">{item.summary}</span>}
        <span className="mt-2 block text-sm text-slate">{[item.authors.map((a) => getPerson(a)!.name).join(", "), shortArea(item.area)].filter(Boolean).join(" · ")}</span>
      </span>
      <ArrowUpRight className="hidden size-6 shrink-0 self-center text-maroon transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 sm:block" aria-hidden="true" />
    </Link>
  );
}

/** Filters live in the address, so a filtered list can be shared. */
export function Library() {
  const params = useSearchParams();
  const query = params.get("q") ?? "";
  const sort = params.get("sort") ?? "newest";

  function update(change: (next: URLSearchParams) => void) {
    const next = new URLSearchParams(params.toString());
    change(next);
    window.history.replaceState(null, "", next.size ? `?${next}` : window.location.pathname);
  }

  const toggle = (key: string, value: string, on: boolean) =>
    update((n) => {
      const rest = n.getAll(key).filter((v) => v !== value);
      n.delete(key);
      for (const v of on ? [...rest, value] : rest) n.append(key, v);
    });

  const picked = (key: string) => params.getAll(key);
  const any = (key: string, test: (value: string) => boolean) => picked(key).length === 0 || picked(key).some(test);

  // Everything except the type filter, so each type tab can show how many items it would list.
  const matching = PUBS.filter(
    (p) =>
      `${p.title} ${p.summary ?? ""}`.toLowerCase().includes(query.toLowerCase()) &&
      any("area", (v) => inArea(p, v)) &&
      any("author", (v) => p.authors.includes(v)) &&
      any("lang", (v) => p.lang === v) &&
      any("year", (v) => String(p.year) === v),
  );
  const results = matching.filter((p) => any("type", (v) => p.type === v)).sort((a, b) =>
    sort === "az" ? a.title.localeCompare(b.title) : (Date.parse(a.date) - Date.parse(b.date)) * (sort === "oldest" ? 1 : -1),
  );

  const chips = GROUPS.flatMap((group) =>
    picked(group.key).map((value) => ({ key: group.key, value, label: group.options.find(([v]) => v === value)?.[1] ?? value })),
  );
  const featured = params.size === 0 ? results[0] : undefined;

  if (PUBS.length === 0) {
    return <p className="rounded-2xl border border-dashed p-10 text-center text-lg text-slate">Our first publications will appear here.</p>;
  }

  return (
    <div>
      <div role="group" aria-label="Type" className="flex flex-wrap gap-2">
        {[null, ...TYPES].map((type) => {
          const on = type ? picked("type").includes(type) : picked("type").length === 0;
          return (
            <button
              key={type ?? "all"}
              type="button"
              aria-pressed={on}
              onClick={() => update((n) => (type ? n.set("type", type) : n.delete("type")))}
              className={cn(PILL, on ? "border-maroon bg-maroon text-white" : "bg-white hover:border-maroon hover:text-maroon")}
            >
              {type ?? "All"}
              <span className={cn("text-xs font-normal", on ? "text-blush" : "text-slate")}>{type ? matching.filter((p) => p.type === type).length : matching.length}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate" aria-hidden="true" />
          <Input type="search" value={query} placeholder="Search by title or keyword" aria-label="Search publications" className="h-10 rounded-full bg-white pl-10 text-base" onChange={(e) => update((n) => (e.target.value ? n.set("q", e.target.value) : n.delete("q")))} />
        </div>
        <div className="flex flex-wrap gap-2">
          {GROUPS.map((group) => (
            <DropdownMenu key={group.key}>
              <DropdownMenuTrigger className={cn(PILL, "bg-white hover:border-maroon")}>
                {group.title}
                {picked(group.key).length > 0 && <span className="grid size-5 place-items-center rounded-full bg-maroon text-xs text-white">{picked(group.key).length}</span>}
                <ChevronDown className="size-4 text-slate" aria-hidden="true" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-auto max-w-80 min-w-48">
                {group.options.map(([value, label]) => (
                  <DropdownMenuCheckboxItem key={value} checked={picked(group.key).includes(value)} onCheckedChange={(on) => toggle(group.key, value, on)} className="py-2">
                    <span lang={langOf(label)}>{label}</span>
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          ))}
        </div>
      </div>

      <div className="mt-6 mb-8 flex flex-wrap items-center justify-between gap-3 border-b-2 border-maroon pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <p role="status" className="mr-2 text-slate">{results.length} of {PUBS.length} items</p>
          {chips.map((chip) => (
            <button key={chip.key + chip.value} type="button" onClick={() => toggle(chip.key, chip.value, false)} className="inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-full bg-blush px-3 text-sm text-deep hover:bg-maroon hover:text-white">
              <span className="sr-only">Remove filter </span>
              <span lang={langOf(chip.label)}>{chip.label}</span>
              <X className="size-3.5" aria-hidden="true" />
            </button>
          ))}
          {params.size > 0 && (
            <button type="button" onClick={() => window.history.replaceState(null, "", window.location.pathname)} className="cursor-pointer text-sm font-semibold text-maroon underline underline-offset-4">Clear all</button>
          )}
        </div>
        <label className="flex items-center gap-2 text-sm">
          Sort
          <select value={sort} onChange={(e) => update((n) => n.set("sort", e.target.value))} className="h-9 rounded-lg border bg-white px-2">
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
            <option value="az">A to Z</option>
          </select>
        </label>
      </div>

      {featured && <Featured item={featured} />}
      <ul>
        {results.filter((p) => p !== featured).map((p) => <li key={p.slug}><Item item={p} /></li>)}
      </ul>
      {results.length === 0 && <p className="rounded-2xl border border-dashed p-10 text-center text-lg">No items match. Clear a filter.</p>}
    </div>
  );
}
