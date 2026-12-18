import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const delay = (seconds: number) => ({ animationDelay: `${seconds}s` });

export function Hero() {
  return (
    // The hero fills the first screen below the header: 5rem, or 8rem and a border from xl up.
    <section className="relative flex min-h-[calc(100svh-5rem)] flex-col bg-slate-950 text-white lg:bg-night xl:min-h-[calc(100svh-8rem-1px)]">
      <div className="relative flex min-h-[calc(100svh-5rem)] flex-col lg:static lg:min-h-0 lg:flex-1">
        {/* Aerial view of the Kathmandu Valley, behind the intro. From lg up it also runs behind the themes. */}
        <div className="absolute inset-0 overflow-hidden">
          {/* On narrow screens the photo is cropped to a tall box, so it is drawn wider than the screen. */}
          <Image src="/hero/kathamandu-valley.jpeg" alt="" fill quality={100} loading="eager" fetchPriority="high" sizes="(min-width: 64rem) 100vw, 150vw" className="hero-zoom object-cover object-center" />
          {/* Darkens the bottom (small screens) or the left side and bottom (large) so the white text stays readable. */}
          <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/65 via-50% to-slate-950/10 lg:hidden" />
          <div className="absolute inset-0 hidden bg-linear-to-r from-slate-950/80 via-slate-950/55 via-45% to-transparent to-80% lg:block" />
          <div className="absolute inset-x-0 bottom-0 hidden h-40 bg-linear-to-t from-slate-950/85 via-slate-950/55 to-transparent lg:block" />
        </div>

        <div className="relative flex flex-1 items-end px-5 pt-24 pb-8 lg:items-center lg:py-12 [@media(min-width:64rem)_and_(max-height:50rem)]:py-6 md:px-8 lg:flex-1 lg:pr-12 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          <div className="max-w-3xl">
            <h1 className="font-display text-[clamp(2.125rem,9.5vw,2.75rem)] leading-[1.05] text-paper font-extrabold tracking-tight drop-shadow-[0_2px_12px_rgb(0_0_0/0.45)] md:text-5xl lg:text-6xl">
              We work on how government{" "}
              <span className="block font-extralight text-white ">decides and delivers.</span>
            </h1>
            <p
              className="mt-5 max-w-xl text-base md:mt-7  md:text-lg leading-relaxed text-pretty text-white/90 drop-shadow-md md:text-xl [@media(min-width:64rem)_and_(max-height:50rem)]:mt-5 [@media(min-width:64rem)_and_(max-height:50rem)]:text-lg"
              style={delay(0.1)}
            >
              We work on the laws, institutions, money and people that turn policy into results.
            </p>
            <div
              className="mt-7 flex flex-col items-stretch gap-4 text-center sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-7 sm:text-left md:mt-9 [@media(min-width:64rem)_and_(max-height:50rem)]:mt-6"
              style={delay(0.2)}
            >
              <Link
                href="/our-work"
                className={cn(
                  buttonVariants(),
                  "group/button relative overflow-hidden duration-300 before:pointer-events-none before:absolute before:inset-y-0 before:-left-1/2 before:w-1/3 before:-skew-x-12 before:-translate-x-full before:bg-linear-to-r before:from-transparent before:via-white/30 before:to-transparent before:opacity-0 before:transition-all before:duration-700 hover:-translate-y-0.5 hover:shadow-button hover:before:translate-x-[450%] hover:before:opacity-100 motion-reduce:before:hidden motion-reduce:hover:translate-y-0 h-12 justify-center gap-2 rounded-sm bg-white px-7 text-base font-semibold text-maroon hover:bg-primary hover:text-white",
                )}
              >
                See our work <ArrowRight className="transition-transform group-hover/button:translate-x-1 " aria-hidden="true" />
              </Link>
              <Link href="/about" className="font-semibold underline decoration-white/50 decoration-1 underline-offset-8 transition-colors hover:decoration-white">
                About the Institute
              </Link>
            </div>
            <Link
              href="/our-work/projects/child-trafficking-pea"
              className="group mt-12 hidden md:inline-flex items-center gap-2 text-sm text-white/90 hover:text-white [@media(min-width:64rem)_and_(max-height:50rem)]:mt-5"
              style={delay(0.3)}
            >
              Featured work: <span className="title-line font-semibold text-white">Political Economy Analysis of Child Trafficking in Nepal</span>
              <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
