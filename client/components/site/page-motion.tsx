"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { animate, inView } from "motion/react";

const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Each block inside a page column; grids and lists give up their items so they can arrive one after another. */
function targets() {
  return [...document.querySelectorAll<HTMLElement>("#main .wrap > *")].flatMap((block) => {
    const isGroup = block.children.length > 1 && (block.matches("ul, ol") || getComputedStyle(block).display === "grid");
    const items = isGroup ? ([...block.children] as HTMLElement[]) : [block];
    // The home hero has its own entrance in globals.css.
    return items.filter((el) => !el.matches("[class*='hero-']"));
  });
}

/**
 * Fades blocks up as they scroll into view, on every page.
 * Nothing is hidden in the server HTML, so the site still reads without JavaScript.
 */
export function PageMotion() {
  const pathname = usePathname();
  const firstPath = useRef(pathname);
  const navigated = useRef(false);

  useBrowserLayoutEffect(() => {
    if (pathname !== firstPath.current) navigated.current = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // The home page moves further and slower, so the entrance is easy to see while scrolling.
    const home = pathname === "/" || pathname === "/ne";
    const rise = home ? 48 : 16;

    const clear = (el: HTMLElement) => {
      el.style.removeProperty("opacity");
      el.style.removeProperty("transform");
    };

    const cleanups = targets().map((el) => {
      const { top, bottom } = el.getBoundingClientRect();
      // On first load, leave what is already on screen alone: hiding it now would make it blink.
      if (bottom < 0 || (!navigated.current && top < window.innerHeight)) return () => {};

      el.style.opacity = "0";
      el.style.transform = `translateY(${rise}px)`;
      const delay = ([...el.parentElement!.children].indexOf(el) % 4) * (home ? 0.12 : 0.05);
      let controls: ReturnType<typeof animate> | undefined;

      const stop = inView(el, () => {
        stop();
        controls = animate(el, { opacity: [0, 1], y: [rise, 0] }, { duration: home ? 0.8 : 0.45, delay, ease: [0.22, 1, 0.36, 1] });
        controls.then(() => clear(el));
      }, { margin: home ? "0px 0px -80px 0px" : "0px 0px 80px 0px" }); // home waits until the block is on screen; elsewhere it starts just before

      return () => {
        stop();
        controls?.stop();
        clear(el);
      };
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, [pathname]);

  return null;
}
