import { Band } from "@/components/site/blocks";
import { PersonCard } from "@/components/site/cards";
import { Newsletter } from "@/components/site/newsletter";
import { PEOPLE } from "@/lib/content";

export function TeamGroup({ group }: { group: "board" | "advisers" }) {
  return (
    <>
      <Band tone="white">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4 lg:grid-cols-6">
          {PEOPLE.filter((p) => p.groups.includes(group)).map((p) => (
            <PersonCard key={p.slug} person={p} role={group === "board" && p.slug === "sambridh-ghimire" ? "Director" : p.role} />
          ))}
        </div>
      </Band>
      <Newsletter />
    </>
  );
}
