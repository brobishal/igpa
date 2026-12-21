"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CalendarDays, ChevronDown, ChevronUp } from "lucide-react";

type EventItem = { slug: string; type: string; year: number; title: string; place: string };

const VISIBLE = 3;
const STEP_MS = 4000;

/**
 * Three event cards show at a time. The list slides up by itself and loops;
 * the up and down buttons move it by one card. Hovering or focusing the list pauses it.
 * With reduced motion on, it never moves by itself and the slide is instant.
 */
export function EventsSlider({ events }: { events: EventItem[] }) {
  const n = events.length;
  const slides = n > VISIBLE;
  // The first cards repeat at the end, so the last step into them can snap back to the start unseen.
  const items = slides ? [...events, ...events.slice(0, VISIBLE)] : events;

  const [idx, setIdx] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const busy = useRef(false);

  const next = useCallback(() => {
    setAnimate(true);
    setIdx((i) => Math.min(i + 1, n));
  }, [n]);

  const prev = useCallback(() => {
    if (idx > 0) {
      setAnimate(true);
      setIdx(idx - 1);
      return;
    }
    // At the top: jump to the repeated copy at the end without animating, then slide up one.
    setAnimate(false);
    setIdx(n);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      setAnimate(true);
      setIdx(n - 1);
    }));
  }, [idx, n]);

  useEffect(() => {
    if (!slides || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      if (!busy.current) next();
    }, STEP_MS);
    return () => clearInterval(t);
  }, [slides, paused, next]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="flex gap-3"
    >
      {/* Viewport: 3 cards of 8rem with 1rem gaps. */}
      <div className="min-w-0 flex-1 overflow-hidden" style={{ height: `${Math.min(n, VISIBLE) * 9 - 1}rem` }}>
        <ul
          className={`${animate ? "transition-[translate] duration-500 ease-in-out motion-reduce:transition-none" : ""}`}
          style={{ translate: `0 calc(${idx} * -9rem)` }}
          onTransitionEnd={() => {
            busy.current = false;
            if (idx >= n) {
              setAnimate(false);
              setIdx(idx - n);
            }
          }}
          onTransitionStart={() => { busy.current = true; }}
        >
          {items.map((event, i) => (
            <li key={`${event.slug}-${i}`} className="pb-4" aria-hidden={i >= n}>
              <Link
                href={`/events/${event.slug}`}
                tabIndex={i >= n ? -1 : undefined}
                className="group flex h-32 gap-5 overflow-hidden border bg-white p-5 transition-colors hover:border-maroon"
              >
                <span className="grid w-20 shrink-0 place-items-center bg-maroon py-3 text-white">
                  <CalendarDays className="size-5" aria-hidden="true" />
                  <span className="mt-1 font-serif text-lg font-bold">{event.year}</span>
                </span>
                <span className="self-center">
                  <span className="block text-xs font-semibold tracking-wider text-maroon uppercase">{event.type} <span className="font-medium text-slate normal-case tracking-normal">· {event.place}</span></span>
                  <span className="mt-1 block font-serif text-lg font-semibold group-hover:text-maroon"><span className="title-line">{event.title}</span></span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {slides && (
        <div className="flex flex-col justify-center gap-3">
          <button type="button" onClick={prev} aria-label="Previous event" className="grid size-11 place-items-center border bg-white text-maroon transition-colors hover:bg-maroon hover:text-white">
            <ChevronUp className="size-5" aria-hidden="true" />
          </button>
          <button type="button" onClick={next} aria-label="Next event" className="grid size-11 place-items-center border bg-white text-maroon transition-colors hover:bg-maroon hover:text-white">
            <ChevronDown className="size-5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
