import { cn } from "@/lib/utils";

const FAR = "M0 160V104L90 82l60 14 92-52 70 30 84-60 66 44 74-22 80 40 92-66 62 34 70-20 76 46 96-58 66 36 84-16 64 34 86-28 48 20 80 14V160Z";
const MID = "M0 160V126l110-34 74 26 96-48 82 40 70-20 104 38 88-62 76 36 84-14 96 44 90-52 72 30 110-36 80 34 108 4 100-12V160Z";
const NEAR = "M0 160v-18l130-26 110 22 120-34 134 40 126-22 140 30 122-40 130 28 116-22 112 32 100-14 100 14V160Z";

/** The Himalayan line that signs the hero, dark bands and footer. */
export function Ridge({ className, fill = "currentColor" }: { className?: string; fill?: string }) {
  return (
    <svg
      viewBox="0 0 1440 160"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn("pointer-events-none block w-full", className)}
    >
      <path d={FAR} fill={fill} fillOpacity="0.28" />
      <path d={MID} fill={fill} fillOpacity="0.45" />
      <path d={NEAR} fill={fill} />
    </svg>
  );
}
