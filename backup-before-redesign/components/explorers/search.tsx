"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { AREAS, langOf, PEOPLE, projectHref, PROJECTS, publicationHref, PUBS } from "@/lib/content";

const INDEX = [
  { group: "Publications and commentary", items: PUBS.map((p) => ({ href: publicationHref(p), title: p.title, text: `${p.type} ${p.summary ?? ""}` })) },
  { group: "Projects", items: PROJECTS.map((p) => ({ href: projectHref(p), title: p.title, text: `${p.client} ${p.summary} ${p.where ?? ""}` })) },
  { group: "People", items: PEOPLE.map((p) => ({ href: `/people/${p.slug}`, title: p.name, text: `${p.role} ${p.bio}` })) },
  { group: "Focus areas", items: AREAS.map((a) => ({ href: `/focus/${a.slug}`, title: a.name, text: a.intro })) },
];

export function SearchResults() {
  const raw = useSearchParams().get("q") ?? "";
  const words = raw.toLowerCase().split(/\s+/).filter(Boolean);
  const groups = INDEX.map((g) => ({
    ...g,
    items: words.length ? g.items.filter((i) => words.every((w) => `${i.title} ${i.text}`.toLowerCase().includes(w))) : [],
  })).filter((g) => g.items.length);
  const total = groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <div className="max-w-3xl">
      <Input type="search" value={raw} aria-label="Search the site" placeholder="Search publications, projects and people" className="h-12 text-base"
        onChange={(e) => window.history.replaceState(null, "", `?q=${encodeURIComponent(e.target.value)}`)} />
      <p role="status" className="mt-4 text-slate">{words.length ? `${total} results` : "Type a word to search."}</p>
      {groups.map((g) => (
        <section key={g.group} className="mt-10">
          <h2 className="mb-2 text-2xl font-bold">{g.group}</h2>
          <ul className="divide-y border-y">
            {g.items.map((i) => (
              <li key={i.href}><Link href={i.href} lang={langOf(i.title)} className="block py-4 font-serif text-lg font-semibold hover:text-maroon">{i.title}</Link></li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
