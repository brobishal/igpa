"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";

const LABEL = "Map of Nepal with Karnali, Lumbini, Madhesh, Koshi and Kathmandu labelled, and lines linking fieldwork sites to Kathmandu.";

/**
 * Animated map that plays once when scrolled into view. It runs longer than five seconds, so it has a pause button.
 * With reduced motion on, or if the browser cannot play it, the still map shows instead.
 */
export function MapVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [still, setStill] = useState(false);
  const [state, setState] = useState<"paused" | "playing" | "ended">("paused");

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !video.canPlayType("video/webm")) {
      setStill(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        video.play().catch(() => {}); // Autoplay refused: the play button is there.
      },
      { threshold: 0.4 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  if (still) {
    return <Image src="/maps/map-nepal.png" alt={LABEL} width={1200} height={700} sizes="(min-width: 1024px) 640px, 100vw" className="h-auto w-full" />;
  }

  const toggle = () => {
    const video = ref.current!;
    if (state === "playing") video.pause();
    else video.play().catch(() => {});
  };
  const [Icon, label] = state === "playing" ? [Pause, "Pause"] : state === "ended" ? [RotateCcw, "Replay"] : [Play, "Play"];

  return (
    <div className="relative">
      <video
        ref={ref}
        src="/maps/nepal-animated.webm"
        muted
        playsInline
        preload="auto"
        aria-label={LABEL}
        onPlay={() => setState("playing")}
        onPause={() => setState("paused")}
        onEnded={() => setState("ended")}
        onError={() => setStill(true)}
        className="aspect-video w-full mix-blend-multiply"
      />
      <button type="button" onClick={toggle} aria-label={`${label} map animation`} className="absolute right-0 bottom-0 grid size-10 place-items-center rounded-full border bg-white text-maroon transition-colors hover:border-maroon">
        <Icon className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}
