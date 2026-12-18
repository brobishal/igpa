import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const QUESTIONS = [
  ["Firm power", "Can the grid deliver through the dry season?"],
  ["The law", "What must an amended Electricity Act allow?"],
  ["Trust", "Which data and AI rules make Nepal a credible host?"],
  ["Value", "Who gains: state, investors or communities?"],
];

export function Flagship() {
  return (
    <section className="relative isolate flex flex-col justify-center overflow-hidden bg-night text-white lg:min-h-[42vw]">
      {/* Credited on /photo-credits. */}
      <Image src="/projects/weather-forecasting-pea.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover object-top" />
      {/* Dark layer keeps the text readable; on wide screens more of the mountain shows on the left. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-night/80 lg:bg-transparent lg:bg-linear-to-r lg:from-night/75 lg:via-night/25 lg:to-night/75" />
      <div className="wrap grid items-center gap-12 py-14 md:py-20 lg:grid-cols-2">
        <div>
          <Badge className="bg-white text-maroon">Proposed programme</Badge>
          <h2 className="mt-5 text-3xl font-bold md:text-5xl">Himalayan Power and Compute</h2>
          <p className="mt-5 max-w-xl text-lg text-blush">
            Nepal has water, mountains and rising hydropower. AI turns electricity into computing power. What must the
            state decide so that Nepal exports more than raw electricity?
          </p>
          <Link href="/subscribe" className={cn(buttonVariants({ size: "lg" }), "mt-8 h-11 gap-2 border-white bg-white px-6 text-deep hover:border-white hover:bg-primary hover:text-white")}>
            Follow this programme <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <ol className="rounded-lg border border-white/10 bg-night/75 px-6 backdrop-blur-sm md:px-8">
          {QUESTIONS.map(([label, question], i) => (
            <li key={label} className="flex gap-5 border-t border-white/20 py-5">
              <span className="font-serif text-3xl leading-none text-white/70">{i + 1}</span>
              <div>
                <p className="text-sm font-semibold tracking-wider text-blush uppercase">{label}</p>
                <p className="mt-1 font-serif text-lg leading-snug">{question}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
