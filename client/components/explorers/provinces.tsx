"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PROJECTS, projectHref } from "@/lib/content";

// The seven provinces, with the projects that record work in each.
const PROVINCES: [string, string[]][] = [
  ["Koshi", ["koshi-agribusiness", "enterprise-growth", "bds-seven-municipalities", "municipal-economic-development-strategies"]],
  ["Madhesh", ["provincial-data-needs", "bds-seven-municipalities"]],
  ["Bagmati", ["child-trafficking-pea", "enterprise-growth", "bds-seven-municipalities"]],
  ["Gandaki", ["child-trafficking-pea", "enterprise-growth", "bds-seven-municipalities"]],
  ["Lumbini", ["provincial-data-needs", "child-trafficking-pea", "enterprise-growth", "bds-seven-municipalities", "municipal-economic-development-strategies"]],
  ["Karnali", ["provincial-data-needs", "bds-seven-municipalities"]],
  ["Sudurpashchim", ["bds-seven-municipalities"]],
];

export function ProvinceExplorer() {
  const [selected, setSelected] = useState("Koshi");
  const slugs = PROVINCES.find(([name]) => name === selected)![1];
  const list = PROJECTS.filter((p) => slugs.includes(p.slug));
  return (
    <div className="grid gap-8 lg:grid-cols-[16rem_1fr]">
      <div className="flex flex-wrap gap-2 lg:flex-col" role="group" aria-label="Choose a province">
        {PROVINCES.map(([name, items]) => (
          <Button key={name} variant={selected === name ? "default" : "outline"} aria-pressed={selected === name} onClick={() => setSelected(name)} className="h-auto min-h-11 justify-between gap-6 px-4 py-2">
            {name} <span className="opacity-70">{items.length}</span>
          </Button>
        ))}
      </div>
      <div aria-live="polite">
        <h3 className="text-2xl font-semibold">{selected}</h3>
        {list.length ? (
          <ul className="mt-4 divide-y border-y">
            {list.map((p) => (
              <li key={p.slug}>
                <Link href={projectHref(p)} className="group block py-4">
                  <span className="block font-serif text-lg font-semibold group-hover:text-maroon">{p.title}</span>
                  <span className="text-sm text-slate">{p.client} · {p.period}</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-slate">No assignments recorded here since 2022.</p>
        )}
      </div>
    </div>
  );
}
