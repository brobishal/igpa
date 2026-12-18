"use client";

import { useEffect, useRef } from "react";
import { animate, inView } from "motion/react";

/** Counts up to the figure when it scrolls into view. The server HTML holds the real figure. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const [, number, suffix] = value.match(/^(\d+)(.*)$/) ?? [];
    if (!number || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let controls: ReturnType<typeof animate> | undefined;
    const stop = inView(el, () => {
      stop();
      controls = animate(0, Number(number), {
        duration: 1.4,
        ease: [0.22, 1, 0.36, 1],
        onUpdate: (n) => (el.textContent = Math.round(n) + suffix),
      });
    });

    return () => {
      stop();
      controls?.stop();
      el.textContent = value;
    };
  }, [value]);

  return <span ref={ref} className="tabular-nums">{value}</span>;
}
