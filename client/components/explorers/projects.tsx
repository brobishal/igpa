"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/site/cards";
import { Button } from "@/components/ui/button";
import { AREAS, inArea, projectsByDate, shortArea } from "@/lib/content";

export function ProjectExplorer() {
  const [area, setArea] = useState("");
  const list = projectsByDate().filter((p) => !area || inArea(p, area));
  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter by focus area">
        {[{ slug: "" }, ...AREAS].map((a) => (
          <Button key={a.slug} variant={area === a.slug ? "default" : "outline"} aria-pressed={area === a.slug} onClick={() => setArea(a.slug)} className="h-auto min-h-10 rounded-full px-4 py-2 whitespace-normal">
            {a.slug ? shortArea(a.slug).replace(" and Sustainable Development", "") : "All"}
          </Button>
        ))}
      </div>
      {list.length ? (
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2">{list.map((p, i) => <ProjectCard key={p.slug} item={p} featured={i === 0} />)}</div>
      ) : (
        <p className="text-lg text-slate">No projects in this area yet.</p>
      )}
    </>
  );
}
