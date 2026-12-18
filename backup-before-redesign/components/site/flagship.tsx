import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Ridge } from "./ridge";

const QUESTIONS = [
  "Firm power: can the grid promise power through the dry season?",
  "The law: what an amended Electricity Act must allow",
  "Data and AI rules that make Nepal a trusted host",
  "Who captures the value: state, investors or communities?",
];

export function Flagship() {
  return (
    <section className="relative overflow-hidden bg-night text-white">
      <div className="wrap relative z-10 grid items-center gap-12 py-16 pb-32 md:py-24 md:pb-44 lg:grid-cols-2">
        <div>
          <Badge className="bg-ochre text-ink">Proposed programme</Badge>
          <h2 className="mt-5 text-3xl font-bold md:text-5xl">Himalayan Power and Compute</h2>
          <p className="mt-5 max-w-xl text-lg text-blush">
            Nepal has water, mountains and a grid built for export. The AI era turns electricity into computing power.
            This programme asks what the state must decide, from the Electricity Act and dry-season supply to data and AI
            rules, for Himalayan hydropower to become an industrial base rather than an export of raw electricity.
          </p>
          <Link href="/subscribe" className={cn(buttonVariants({ size: "lg" }), "mt-8 h-11 bg-white px-6 text-deep hover:bg-blush")}>
            Follow this programme
          </Link>
        </div>
        <ol className="grid gap-3">
          {QUESTIONS.map((q, i) => (
            <li key={q} className="reveal flex gap-5 rounded-2xl border border-white/15 bg-white/5 p-5 transition-colors hover:bg-white/10">
              <span className="font-serif text-3xl leading-none text-ochre">{i + 1}</span>
              <span className="font-serif text-lg leading-snug">{q}</span>
            </li>
          ))}
        </ol>
      </div>
      <Ridge className="absolute inset-x-0 bottom-0 h-28 text-deep md:h-40" />
    </section>
  );
}
