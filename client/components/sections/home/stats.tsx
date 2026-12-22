import { CountUp } from "@/components/sections/home/count-up";
import { PEOPLE } from "@/lib/content";

const STATS = [
  ["7", "major assignments since 2022"],
  ["4", "provincial governments engaged"],
  ["425+", "enterprises surveyed on three corridors"],
  [String(PEOPLE.length), "board members, staff and advisers"],
];

export function Stats() {
  return (
    <div className="border-b bg-paper">
      <dl className="wrap grid grid-cols-2 gap-x-8 lg:grid-cols-4">
        {STATS.map(([n, label]) => (
          <div key={label} className="flex flex-col-reverse justify-end py-6 md:py-7">
            <dt className="mt-2 text-sm text-slate">{label}</dt>
            <dd className="font-serif text-4xl font-bold text-maroon md:text-5xl"><CountUp value={n} /></dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
