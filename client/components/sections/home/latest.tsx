import { Band, SectionHead } from "@/components/site/blocks";
import { ProjectCard, PublicationCard } from "@/components/site/cards";
import { projectsByDate, PUBS } from "@/lib/content";

export function Latest() {
  const [newest, next] = [...PUBS].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
  // Projects fill the places that publications do not.
  const projects = projectsByDate().slice(0, 4 - [newest, next].filter(Boolean).length);
  return (
    <Band tone="paper" className="py-10 md:py-14">
      <SectionHead eyebrow="Latest" title="New from the Institute" text={newest ? "Recent research, commentary and assignments." : "Recent assignments."} href={newest ? "/publications" : "/our-work/projects"} linkText={newest ? "All publications" : "All projects"} />
      <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
        {newest && <PublicationCard item={newest} />}
        {projects.map((p) => <ProjectCard key={p.slug} item={p} />)}
        {next && <PublicationCard item={next} />}
      </div>
    </Band>
  );
}
