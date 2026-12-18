import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const THEMES = [
  { name: "Participatory governance", text: "Policy reform for equality, justice and a say for citizens." },
  { name: "Free enterprise", text: "Investment, infrastructure and the labour market." },
  { name: "Human capital", text: "Growth that begins with investing in people." },
];

const delay = (seconds: number) => ({ animationDelay: `${seconds}s` });

export function Hero({ featured }: { featured: { href: string; title: string } }) {
  return (
    // The header is 5rem plus a 3px rule, so the hero fills the rest of the first screen.
    <section className="relative isolate flex min-h-[calc(100svh-5.25rem)] flex-col overflow-hidden bg-night text-white">
      {/* Temporary photo from the old website: replace public/hero/hero.jpg once a cleared one is available. */}
      <div className="absolute inset-y-0 right-0 -z-20 w-full lg:w-3/4">
        <Image src="/hero/hero.jpg" alt="" fill loading="eager" fetchPriority="high" sizes="(min-width: 1024px) 75vw, 100vw" className="object-cover object-[50%_25%]" />
      </div>
      <div className="absolute inset-0 -z-10 bg-night/70 lg:bg-transparent lg:bg-linear-to-r lg:from-night lg:from-25% lg:via-night/70 lg:via-50% lg:to-night/10" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-linear-to-t from-night/90 to-transparent" aria-hidden="true" />

      <div className="wrap flex flex-1 items-center py-16">
        <div className="max-w-xl">
          <h1 className="hero-rise text-[2.75rem] leading-[1.08] font-bold tracking-tight md:text-6xl">
            Advancing Nepal’s economy and governance.
          </h1>
          <p className="hero-rise mt-6 max-w-md text-lg leading-relaxed text-white/85" style={delay(0.1)}>
            A non-profit policy and research think tank contributing evidence-based insight on government, at every level.
          </p>
          <div className="hero-rise mt-9 flex flex-wrap items-center gap-x-7 gap-y-4" style={delay(0.2)}>
            <Link href="/our-work" className={cn(buttonVariants({ size: "lg" }), "h-12 gap-2 rounded-full bg-white px-7 text-base font-semibold text-maroon hover:bg-paper")}>
              See our work <ArrowRight aria-hidden="true" />
            </Link>
            <Link href="/about" className="font-semibold underline-offset-8 hover:underline">
              About the Institute
            </Link>
          </div>
          <Link href={featured.href} className="hero-rise group mt-10 inline-flex items-center gap-2 text-sm text-white/75 hover:text-white" style={delay(0.3)}>
            Featured paper: <span className="font-semibold text-white">{featured.title.split(":")[0]}</span>
            <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <ul className="wrap grid md:grid-cols-3 md:gap-8" aria-label="Our themes">
        {THEMES.map((theme) => (
          <li key={theme.name} className="border-t border-white/25 py-5">
            <p className="font-serif text-lg font-semibold">{theme.name}</p>
            <p className="mt-1 text-sm text-white/75">{theme.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
