"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { searchContent } from "@/components/explorers/search";
import { AREAS } from "@/lib/content";

const BROWSE = [
  ["Publications", "/publications"],
  ["Projects", "/our-work/projects"],
  ["Team", "/team/board-of-directors"],
  ["Events", "/events"],
];

const PER_GROUP = 3;

// The panel that drops over the page from the header's search button.
export function SearchPanel({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const typed = query.trim() !== "";
  const groups = searchContent(query);
  const total = groups.reduce((n, g) => n + g.items.length, 0);
  const results = `/search?q=${encodeURIComponent(query.trim())}`;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="absolute inset-x-0 top-full">
      {/* Dims the page; a click closes the search. */}
      <div className="absolute inset-x-0 top-0 h-svh animate-in bg-night/60 duration-200 fade-in" onClick={onClose} aria-hidden="true" />
      <div data-lenis-prevent className="relative max-h-[calc(100svh-8rem)] animate-in overflow-y-auto overscroll-contain border-t-2 border-maroon bg-white text-ink shadow-xl duration-200 fade-in slide-in-from-top-2">
        {/* A click on any link inside closes the panel. */}
        <div className="wrap py-6 md:py-8" onClick={(e) => (e.target as HTMLElement).closest("a") && onClose()}>
          <div className="mx-auto max-w-3xl">
            <form
              role="search"
              className="flex items-center gap-3 border-b-2 border-border pb-3 transition-colors focus-within:border-maroon"
              onSubmit={(e) => {
                e.preventDefault();
                if (!typed) return;
                router.push(results);
                onClose();
              }}
            >
              <Search className="size-6 shrink-0 text-maroon" aria-hidden="true" />
              <input type="search" autoFocus value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search the site" placeholder="Search the Institute" className="min-w-0 flex-1 bg-transparent [&::-webkit-search-cancel-button]:appearance-none font-serif text-xl outline-none placeholder:text-slate md:text-2xl" />
            </form>

            {typed ? (
              <>
                <p role="status" className="mt-4 text-sm text-slate">{total ? `${total} ${total === 1 ? "result" : "results"}` : "No results. Try another word."}</p>
                {groups.map((g) => (
                  <section key={g.group} className="mt-5">
                    <h2 className="text-xs font-semibold tracking-wider text-maroon uppercase">{g.group}</h2>
                    <ul className="mt-1 divide-y">
                      {g.items.slice(0, PER_GROUP).map((i) => (
                        <li key={i.href}><Link href={i.href} className="block py-2.5 font-semibold hover:text-maroon">{i.title}</Link></li>
                      ))}
                    </ul>
                  </section>
                ))}
                {total > 0 && (
                  <Link href={results} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-maroon">
                    See all results <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                )}
              </>
            ) : (
              <div className="mt-6 grid gap-6 sm:grid-cols-[1fr_2fr]">
                <div>
                  <h2 className="text-xs font-semibold tracking-wider text-maroon uppercase">Browse</h2>
                  <ul className="mt-2">
                    {BROWSE.map(([label, href]) => (
                      <li key={href}><Link href={href} className="block py-1.5 font-semibold hover:text-maroon">{label}</Link></li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h2 className="text-xs font-semibold tracking-wider text-maroon uppercase">Focus areas</h2>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {AREAS.map((a) => (
                      <li key={a.slug}><Link href={`/focus/${a.slug}`} className="block rounded-sm border bg-paper px-3 py-1.5 text-sm transition-colors hover:border-maroon hover:text-maroon">{a.name}</Link></li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
