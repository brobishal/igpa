"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AREAS, getArea, getPerson, inArea, langOf, publicationHref, PUBS } from "@/lib/content";
import { cn } from "@/lib/utils";

const GROUPS = [
  { key: "type", title: "Type", options: [...new Set(PUBS.map((p) => p.type))].map((t) => [t, t]) },
  { key: "area", title: "Focus area", options: AREAS.map((a) => [a.slug, a.name]) },
  { key: "author", title: "Author", options: [...new Set(PUBS.flatMap((p) => p.authors))].map((a) => [a, getPerson(a)!.name]) },
  { key: "lang", title: "Language", options: [["English", "English"], ["Nepali", "नेपाली"]] },
  { key: "year", title: "Year", options: [...new Set(PUBS.map((p) => String(p.year)))].sort().reverse().map((y) => [y, y]) },
];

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

  const picked = (key: string) => params.getAll(key);
  const any = (key: string, test: (value: string) => boolean) => picked(key).length === 0 || picked(key).some(test);

  const results = PUBS.filter(
    (p) =>
      `${p.title} ${p.summary ?? ""}`.toLowerCase().includes(query.toLowerCase()) &&
      any("type", (v) => p.type === v) &&
      any("area", (v) => inArea(p, v)) &&
      any("author", (v) => p.authors.includes(v)) &&
      any("lang", (v) => p.lang === v) &&
      any("year", (v) => String(p.year) === v),
  ).sort((a, b) =>
    sort === "az" ? a.title.localeCompare(b.title) : (Date.parse(a.date) - Date.parse(b.date)) * (sort === "oldest" ? 1 : -1),
  );

  return (
    <div className="grid gap-10 lg:grid-cols-[17rem_1fr]">
      <aside aria-label="Filters" className="grid content-start gap-7 self-start rounded-2xl border bg-paper p-5">
        <Input type="search" value={query} placeholder="Title or keyword" aria-label="Search publications" className="h-11 bg-white text-base" onChange={(e) => update((n) => (e.target.value ? n.set("q", e.target.value) : n.delete("q")))} />
        {GROUPS.map((group) => (
          <fieldset key={group.key}>
            <legend className="mb-2 text-xs font-semibold tracking-[0.12em] text-slate uppercase">{group.title}</legend>
            {group.options.map(([value, label]) => (
              <Label key={value} className="flex cursor-pointer items-start gap-2.5 py-1.5 leading-snug font-normal">
                <Checkbox
                  checked={picked(group.key).includes(value)}
                  onCheckedChange={(on) =>
                    update((n) => {
                      const rest = n.getAll(group.key).filter((v) => v !== value);
                      n.delete(group.key);
                      for (const v of on ? [...rest, value] : rest) n.append(group.key, v);
                    })
                  }
                  className="bg-white"
                />
                <span lang={langOf(label)}>{label}</span>
              </Label>
            ))}
          </fieldset>
        ))}
        {params.size > 0 && (
          <Button variant="outline" onClick={() => window.history.replaceState(null, "", window.location.pathname)}>Clear all filters</Button>
        )}
      </aside>

      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
          <p role="status" className="text-slate">{results.length} of {PUBS.length} items</p>
          <label className="flex items-center gap-2 text-sm">
            Sort
            <select value={sort} onChange={(e) => update((n) => n.set("sort", e.target.value))} className="h-9 rounded-lg border bg-white px-2">
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
              <option value="az">A to Z</option>
            </select>
          </label>
        </div>
        <ul className="divide-y">
          {results.map((p) => (
            <li key={p.slug}>
              <Link href={publicationHref(p)} className="group grid grid-cols-[5rem_1fr] gap-5 py-6 sm:grid-cols-[7.5rem_1fr] sm:gap-7">
                <span lang={langOf(p.title)} aria-hidden="true" className={cn("flex aspect-[3/4] items-end self-start overflow-hidden rounded-lg p-2.5 font-serif text-[0.625rem] leading-snug shadow-md transition-transform group-hover:-translate-y-1", p.type === "Commentary" ? "border bg-paper" : "bg-linear-to-br from-maroon to-deep text-white")}>
                  <span className="line-clamp-5">{p.title}</span>
                </span>
                <span>
                  <span className="text-xs font-semibold tracking-wider text-maroon uppercase">{p.type}</span>
                  <span lang={langOf(p.title)} className="mt-1 block font-serif text-xl leading-snug font-semibold group-hover:text-maroon">{p.title}</span>
                  {p.summary && <span className="mt-2 block text-slate">{p.summary}</span>}
                  <span className="mt-2 block text-sm text-slate">
                    {[p.date, p.authors.map((a) => getPerson(a)!.name).join(", "), getArea(p.area)!.name, p.lang].filter(Boolean).join(" · ")}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {results.length === 0 && <p className="py-10 text-lg">No items match. Clear a filter.</p>}
      </div>
    </div>
  );
}
